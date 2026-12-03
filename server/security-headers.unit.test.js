// Verifica a política HTTP local e sua equivalência no frontend público.
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createApp } from "./app.js";

test("U08/I21: aplica a política em sucesso e erro e reserva HSTS para a Vercel", async (context) => {
  const server = createApp({ query: async () => ({ rows: [] }) }, { log: () => {} }).listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, "listening");
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  const hosted = new Map(config.headers?.[0]?.headers.map(({ key, value }) => [key.toLowerCase(), value]));
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const path of ["/api/health", "/api/inexistente"]) {
    const { headers } = await fetch(origin + path);
    for (const name of ["x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy", "content-security-policy"]) {
      assert.ok(headers.get(name), name);
      assert.equal(headers.get(name), hosted.get(name), name);
    }
    assert.match(headers.get("content-security-policy"), /frame-ancestors 'none'/);
    assert.match(headers.get("content-security-policy"), /script-src 'self'/);
    assert.equal(headers.get("strict-transport-security"), null);
  }
  assert.equal(hosted.get("strict-transport-security"), "max-age=31536000");
});

test("I02/I20: falha do banco mantém a resposta genérica e correlacionada", async (context) => {
  const entries = [];
  const pool = { query: async () => { throw new Error("mensagem interna do banco"); } };
  const server = createApp(pool, { log: (entry) => entries.push(entry) }).listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  const health = await fetch(origin + "/api/health");
  assert.equal(health.status, 503);
  assert.deepEqual(await health.json(), { status: "unavailable" });
  const login = await fetch(origin + "/api/auth/login", {
    method: "POST",
    headers: { Origin: process.env.APP_ORIGIN || origin, "Content-Type": "application/json" },
    body: JSON.stringify({ email: "aluno@sincro.test", password: "senha fictícia" }),
  });
  assert.equal(login.status, 500);
  assert.deepEqual(await login.json(), { code: "UNAVAILABLE" });
  assert.deepEqual(entries.map(({ status, requestId }) => [status, requestId]), [
    [503, health.headers.get("x-request-id")],
    [500, login.headers.get("x-request-id")],
  ]);
  assert.doesNotMatch(JSON.stringify(entries), /mensagem interna|aluno@sincro|senha fictícia/);
  for (const { error } of entries) {
    assert.equal(error.name, "Error");
    assert.match(error.stack[0], /^at /);
  }
});
