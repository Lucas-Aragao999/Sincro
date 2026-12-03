// Define a API na mesma origem do aplicativo e os limites da sessão.
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import express from "express";
import { hashPassword, verifyPassword, sessionDigest } from "./password.js";
import { registerClasses } from "./classes.js";
import { requestLog } from "./request-log.js";
import { createRateLimit } from "./rate-limit.js";
import { errorSummary } from "./error-summary.js";

const cookieName = "sincro_session";
// As contas do seed têm senha pública; trocá-la bloquearia a demonstração para todos.
export const demoAccounts = ["aluno@sincro.test", "professor@sincro.test"];
const invalidHash = await hashPassword(randomBytes(32).toString("hex"));
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
};

// Extrai apenas tokens no formato gerado pelo servidor.
function sessionToken(request) {
  return request.headers.cookie?.match(/(?:^|;\s*)sincro_session=([a-f0-9]{64})(?=;|$)/)?.[1];
}

// Consulta o usuário e a validade da sessão usados pelas rotas protegidas.
async function findSession(pool, token) {
  const { rows: [session] } = await pool.query(
    `SELECT u.id, u.email, u.name, u.role, s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`, [sessionDigest(token)],
  );
  return session;
}

// Monta uma instância da API com o pool injetado para execução e testes.
export function createApp(pool, { log } = {}) {
  const app = express();
  const production = process.env.NODE_ENV === "production";
  const origin = process.env.APP_ORIGIN;
  if (production && !origin) throw new Error("Configure APP_ORIGIN em produção.");
  const cookie = { httpOnly: true, secure: production, sameSite: "lax", path: "/api" };
  const legacyCookie = { ...cookie, path: "/api/auth" };
  // O teto por IP é folgado porque uma escola inteira pode sair pelo mesmo endereço.
  const ipLimit = createRateLimit({ limit: 100 });
  const accountLimit = createRateLimit();

  // Só confia em X-Forwarded-For quando o número de proxies é informado.
  const proxies = Number(process.env.TRUST_PROXY ?? 0);
  if (proxies > 0) app.set("trust proxy", proxies);
  app.disable("x-powered-by");
  app.use((_request, response, next) => {
    response.set(securityHeaders);
    next();
  });
  app.use(requestLog(log));
  app.use(["/api/auth", "/api/classes"], (request, response, next) => {
    response.set("Cache-Control", "no-store");
    const expected = origin || `http://${request.get("host")}`;
    if (!["GET", "HEAD"].includes(request.method) && request.get("origin") !== expected) {
      return response.status(403).json({ code: "INVALID_ORIGIN" });
    }
    next();
  });
  app.post("/api/classes/:classId/activities/:activityId/delivery", express.json({ limit: "64kb" }));
  app.use("/api", express.json({ limit: "32kb" }));

  app.get("/api/health", async (_request, response) => {
    try {
      await pool.query("SELECT 1");
      response.json({ status: "ok" });
    } catch (error) {
      response.locals.error = errorSummary(error);
      response.status(503).json({ status: "unavailable" });
    }
  });

  const limited = (response, seconds) => response.set("Retry-After", String(seconds)).status(429).json({ code: "RATE_LIMITED" });

  app.post("/api/auth/login", async (request, response) => {
    const ipRetry = ipLimit(request.ip);
    if (ipRetry) return limited(response, ipRetry);

    const { email, password } = request.body ?? {};
    const normalized = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (normalized.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ||
        typeof password !== "string" || !password || password.length > 256) {
      return response.status(400).json({ code: "INVALID_INPUT" });
    }
    // A vaga é reservada antes da senha para que envios paralelos não furem o limite.
    const accountKey = `${request.ip} ${normalized}`;
    const accountRetry = accountLimit(accountKey);
    if (accountRetry) {
      ipLimit.release(request.ip);
      return limited(response, accountRetry);
    }
    const { rows: [account] } = await pool.query(
      "SELECT id, email, name, role, password_hash FROM users WHERE email = $1", [normalized],
    );
    const valid = await verifyPassword(password, account?.password_hash ?? invalidHash);
    if (!account || !valid) return response.status(401).json({ code: "INVALID_CREDENTIALS" });
    accountLimit.release(accountKey);
    ipLimit.release(request.ip);

    const token = randomBytes(32).toString("hex");
    const previous = sessionToken(request);
    const { rows: [{ expires_at: expiresAt }] } = await pool.query(
      `WITH revoked AS (DELETE FROM sessions WHERE token_hash = $3 OR expires_at <= now())
       INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '8 hours')
       RETURNING expires_at`,
      [sessionDigest(token), account.id, previous ? sessionDigest(previous) : null],
    );
    const { id, name, role } = account;
    if (previous) response.clearCookie(cookieName, legacyCookie);
    response.cookie(cookieName, token, cookie).json({ user: { id, email: account.email, name, role }, expiresAt });
  });

  app.get("/api/auth/session", async (request, response) => {
    const token = sessionToken(request);
    if (!token) return response.status(401).json({ code: "NO_SESSION" });
    const session = await findSession(pool, token);
    if (!session) {
      return response.clearCookie(cookieName, legacyCookie).clearCookie(cookieName, cookie).status(401).json({ code: "SESSION_EXPIRED" });
    }
    const { expires_at: expiresAt, ...user } = session;
    response.clearCookie(cookieName, legacyCookie).cookie(cookieName, token, cookie).json({ user, expiresAt });
  });

  app.post("/api/auth/logout", async (request, response) => {
    const token = sessionToken(request);
    if (token) await pool.query("DELETE FROM sessions WHERE token_hash = $1", [sessionDigest(token)]);
    response.clearCookie(cookieName, legacyCookie).clearCookie(cookieName, cookie).sendStatus(204);
  });

  // Troca a senha da própria conta e encerra as demais sessões abertas com a senha antiga.
  app.post("/api/auth/password", async (request, response) => {
    const token = sessionToken(request);
    const session = token && await findSession(pool, token);
    if (!session) return response.status(401).json({ code: token ? "SESSION_EXPIRED" : "NO_SESSION" });
    if (demoAccounts.includes(session.email)) return response.status(403).json({ code: "DEMO_ACCOUNT" });
    const { current, next } = request.body ?? {};
    if (typeof current !== "string" || !current || current.length > 256 ||
        typeof next !== "string" || next.length < 8 || next.length > 256 || next === current) {
      return response.status(400).json({ code: "INVALID_INPUT" });
    }
    const key = `password ${session.id}`;
    const retry = accountLimit(key);
    if (retry) return limited(response, retry);
    const { rows: [account] } = await pool.query("SELECT password_hash FROM users WHERE id = $1", [session.id]);
    if (!await verifyPassword(current, account?.password_hash ?? invalidHash)) {
      return response.status(403).json({ code: "WRONG_PASSWORD" });
    }
    accountLimit.release(key);
    await pool.query(
      `WITH changed AS (UPDATE users SET password_hash = $2 WHERE id = $1)
       DELETE FROM sessions WHERE user_id = $1 AND token_hash <> $3`,
      [session.id, await hashPassword(next), sessionDigest(token)],
    );
    response.sendStatus(204);
  });

  app.use("/api/classes", async (request, response, next) => {
    const token = sessionToken(request);
    const session = token && await findSession(pool, token);
    if (!session) return response.status(401).json({ code: token ? "SESSION_EXPIRED" : "NO_SESSION" });
    response.locals.user = session;
    next();
  });
  registerClasses(app, pool);

  app.use("/api", (_request, response) => response.status(404).json({ code: "NOT_FOUND" }));
  const build = fileURLToPath(new URL("../dist/", import.meta.url));
  app.use("/Sincro", express.static(build));
  app.get("/Sincro/{*path}", (_request, response) => response.sendFile("index.html", { root: build }));
  app.get("/", (_request, response) => response.redirect("/Sincro/"));

  app.use((error, _request, response, _next) => {
    if (response.headersSent) return _next(error);
    const status = error.status === 400 || error.status === 413 ? error.status : 500;
    if (status === 500) response.locals.error = errorSummary(error);
    response.status(status).json({ code: status === 500 ? "UNAVAILABLE" : "INVALID_INPUT" });
  });
  return app;
}
