// Exercita o fluxo de sessão contra um PostgreSQL de teste já migrado.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";
import { pool } from "./db.js";
import { hashPassword, sessionDigest } from "./password.js";

test("login, sessão persistida, expiração e logout", async (context) => {
  const logs = [];
  const app = createApp(pool, { log: (entry) => logs.push(entry) });
  const runId = randomUUID();
  const password = randomUUID();
  const roles = ["aluno", "professor", "professor", "aluno"];
  const emails = roles.map((role, index) => `${role}-${index}-${runId}@sincro.test`);
  const server = app.listen(0, "127.0.0.1");
  context.after(async () => {
    try {
      await new Promise((resolve) => server.close(resolve));
      await pool.query("DELETE FROM users WHERE email = ANY($1)", [emails]);
    } finally {
      await pool.end();
    }
  });
  await once(server, "listening");
  for (const [index, role] of roles.entries()) {
    await pool.query("INSERT INTO users (email, name, role, password_hash) VALUES ($1, $2, $3, $4)", [
      emails[index], `Teste ${role}`, role, await hashPassword(password),
    ]);
  }
  const origin = `http://127.0.0.1:${server.address().port}`;
  const expectedOrigin = process.env.APP_ORIGIN || origin;
  const request = (path, options) => fetch(origin + path, options);
  const login = (email, password, requestOrigin = expectedOrigin) => request("/api/auth/login", {
    method: "POST",
    headers: { Origin: requestOrigin, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const health = await request("/api/health");
  assert.equal(health.status, 200);
  assert.equal(logs.find((entry) => entry.requestId === health.headers.get("x-request-id"))?.status, 200);
  assert.equal((await request("/api/auth/session")).status, 401);
  assert.equal((await login("inválido", "")).status, 400);
  assert.equal((await login(emails[0], "incorreta")).status, 401);
  assert.equal((await login(emails[0], password, "https://example.test")).status, 403);
  const missingOrigin = await request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: emails[0], password }),
  });
  assert.equal(missingOrigin.status, 403);

  // Autentica os perfis e conserva seus cookies para verificar isolamento.
  const cookies = [];
  for (const [index, role] of roles.entries()) {
    const entry = await login(emails[index], password);
    assert.equal(entry.status, 200);
    assert.equal((await entry.json()).user.role, role);
    const cookie = entry.headers.get("set-cookie");
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /SameSite=Lax/);
    if (process.env.NODE_ENV === "production") assert.match(cookie, /; Secure(?:;|$)/);
    const headers = { Cookie: cookie.split(";")[0] };
    cookies.push(headers);
    const session = await request("/api/auth/session", { headers });
    assert.equal((await session.json()).user.role, role);
  }

  // Exercita as operações autenticadas com os cookies emitidos pela API.
  const classes = (profile, suffix = "", body) => request("/api/classes" + suffix, {
    method: body ? "POST" : "GET",
    headers: { ...cookies[profile], Origin: expectedOrigin, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  assert.equal((await request("/api/classes")).status, 401);
  assert.equal((await classes(0, "", { name: "Turma" })).status, 403);
  assert.equal((await classes(1, "", { name: " " })).status, 400);
  const created = await classes(1, "", { name: "Turma de integração" });
  assert.equal(created.status, 201);
  const group = (await created.json()).class;
  assert.match(group.code, /^[A-HJKMNP-Z2-9]{8}$/);
  const activity = {
    id: randomUUID(),
    title: "Atividade de integração",
    instructions: "Leia e responda.",
    date: "2027-02-28",
    time: "23:30",
  };
  const publish = (profile, body) => classes(profile, "/" + group.id + "/activities", body);
  assert.equal((await publish(0, activity)).status, 403);
  assert.equal((await publish(2, activity)).status, 404);
  assert.equal((await publish(1, { ...activity, date: "2027-02-29" })).status, 400);
  const publication = await publish(1, activity);
  assert.equal(publication.status, 201);
  assert.equal((await publication.json()).activity.deadline, "2027-03-01T02:30:00.000Z");
  assert.equal((await publish(1, activity)).status, 201);
  assert.deepEqual((await (await classes(2)).json()).classes, []);
  const beforeEnrollment = await (await classes(0)).json();
  assert.deepEqual(beforeEnrollment.classes, []);
  assert.deepEqual(beforeEnrollment.activities, []);
  assert.equal((await classes(1, "/join", { code: group.code })).status, 403);
  assert.equal((await classes(0, "/join", { code: "0000000000000000" })).status, 404);
  const enrollment = await Promise.all([classes(0, "/join", { code: `${group.code.slice(0, 4)}-${group.code.slice(4)}`.toLowerCase() }), classes(0, "/join", { code: group.code })]);
  assert.deepEqual(enrollment.map((result) => result.status).sort(), [201, 409]);
  const enrolledCatalog = await (await classes(0)).json();
  const [studentClass] = enrolledCatalog.classes;
  assert.deepEqual(enrolledCatalog.activities.map((item) => item.id), [activity.id]);
  assert.equal(studentClass.id, group.id);
  assert.equal(studentClass.code, undefined);
  assert.equal(studentClass.members, undefined);
  const [teacherClass] = (await (await classes(1)).json()).classes;
  assert.deepEqual(teacherClass.members, [emails[0]]);

  // Confere a entrega tardia, o isolamento e a preservação do primeiro envio.
  const deliveryPath = `/${group.id}/activities/${activity.id}/delivery`;
  assert.deepEqual((await (await classes(3, "/agenda")).json()).activities, []);
  await pool.query("UPDATE activities SET deadline = now() + interval '1 day' WHERE id = $1", [activity.id]);
  assert.equal((await (await classes(0, "/agenda")).json()).activities[0].status, "Pendente");
  await pool.query("UPDATE activities SET deadline = now() - interval '1 day' WHERE id = $1", [activity.id]);
  assert.equal((await classes(0, deliveryPath, { body: "  " })).status, 400);
  assert.equal((await classes(1, deliveryPath, { body: "Resposta" })).status, 403);
  assert.equal((await classes(3, deliveryPath, { body: "Resposta" })).status, 404);
  const attempts = await Promise.all([
    classes(0, deliveryPath, { body: "Minha resposta\nSegunda linha" }),
    classes(0, deliveryPath, { body: "Minha resposta\nSegunda linha" }),
  ]);
  assert.deepEqual(attempts.map((result) => result.status), [200, 200]);
  const { delivery } = await attempts[0].json();
  assert.equal(delivery.body, "Minha resposta\nSegunda linha");
  assert.ok(Number.isFinite(Date.parse(delivery.createdAt)));
  assert.deepEqual((await attempts[1].json()).delivery, delivery);
  assert.deepEqual((await (await classes(0, deliveryPath, { body: "Substituição" })).json()).delivery, delivery);
  assert.equal((await classes(3, "/join", { code: group.code })).status, 201);
  for (const [profile, expected] of [[0, { [emails[0]]: delivery }], [1, { [emails[0]]: delivery }], [3, {}]]) {
    const catalog = await (await classes(profile)).json();
    assert.deepEqual(catalog.activities.find((item) => item.id === activity.id).deliveries, expected);
  }
  assert.deepEqual((await (await classes(2)).json()).activities, []);

  const detailPath = `/${group.id}`;
  const activityPath = `${detailPath}/activities/${activity.id}`;
  assert.equal((await classes(2, detailPath)).status, 404);
  assert.equal((await classes(2, activityPath)).status, 404);
  assert.equal((await classes(0, "/invalido")).status, 404);
  const studentDetail = await (await classes(0, detailPath)).json();
  assert.equal(studentDetail.class.id, group.id);
  assert.equal(studentDetail.class.code, undefined);
  assert.deepEqual((await (await classes(1, activityPath)).json()).activity.deliveries, { [emails[0]]: delivery });
  const summary = await (await classes(1, "?summary=1")).json();
  assert.deepEqual(summary.activities.find((entry) => entry.id === activity.id).deliveries, {
    [emails[0]]: { createdAt: delivery.createdAt },
  });
  assert.deepEqual((await (await classes(3, activityPath)).json()).activity.deliveries, {});
  for (const [profile, status] of [[0, "Entregue com atraso"], [3, "Atrasada"]]) {
    const agenda = await (await classes(profile, "/agenda")).json();
    assert.deepEqual(agenda.activities.map((entry) => [entry.id, entry.className, entry.status]), [[activity.id, group.name, status]]);
    assert.equal(agenda.activities[0].deliveries, undefined);
  }
  assert.equal((await classes(1, "/agenda")).status, 403);
  for (let attempt = 0; attempt < 9; attempt++) {
    assert.equal((await classes(3, "/join", { code: "0000000000000000" })).status, 404);
  }
  const limited = await classes(3, "/join", { code: group.code });
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("retry-after")) > 0);
  assert.equal((await classes(0, "/join", { code: group.code })).status, 409);
  for (let attempt = 0; attempt < 9; attempt++) assert.equal((await login(emails[0], "incorreta")).status, 401);
  const loginLimited = await login(emails[0], password);
  assert.equal(loginLimited.status, 429);
  assert.ok(Number(loginLimited.headers.get("retry-after")) > 0);

  for (const [index, role] of roles.entries()) {
    const headers = cookies[index];
    if (role === "professor") {
      await pool.query("UPDATE sessions SET expires_at = now() WHERE token_hash = $1", [
        sessionDigest(headers.Cookie.split("=")[1]),
      ]);
      const expired = await request("/api/auth/session", { headers });
      assert.equal(expired.status, 401);
      assert.equal((await expired.json()).code, "SESSION_EXPIRED");
    }
    const logout = await request("/api/auth/logout", { method: "POST", headers: { ...headers, Origin: expectedOrigin } });
    assert.equal(logout.status, 204);
    assert.equal((await request("/api/auth/session", { headers })).status, 401);
  }
});
