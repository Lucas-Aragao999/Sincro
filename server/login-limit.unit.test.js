// Verifica o limite de login por conta e por IP sem depender de banco.
import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";
import { hashPassword } from "./password.js";

const password = "senha fictícia";
const hash = await hashPassword(password);
const pool = {
  query: async (sql, values) => {
    if (sql.includes("FROM users WHERE email")) {
      return { rows: [{ id: 1, email: values[0], name: "Teste", role: "aluno", password_hash: hash }] };
    }
    return { rows: [{ expires_at: new Date() }] };
  },
};

// Sobe uma API isolada e devolve a função que tenta o login.
async function start(context) {
  const server = createApp(pool, { log: () => {} }).listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  return async (email, secret, headers) => (await fetch(origin + "/api/auth/login", {
    method: "POST",
    headers: { Origin: process.env.APP_ORIGIN || origin, "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ email, password: secret }),
  })).status;
}

test("logins corretos não consomem o limite", async (context) => {
  const login = await start(context);
  for (let attempt = 0; attempt < 12; attempt++) assert.equal(await login("a@sincro.test", password), 200);
});

test("falhas bloqueiam só a conta atacada naquele IP", async (context) => {
  const login = await start(context);
  for (let attempt = 0; attempt < 10; attempt++) assert.equal(await login("a@sincro.test", "errada"), 401);
  assert.equal(await login("A@sincro.test ", password), 429);
  assert.equal(await login("b@sincro.test", password), 200);
});

test("o IP tem um teto próprio e o proxy confiável separa os clientes", async (context) => {
  process.env.TRUST_PROXY = "1";
  context.after(() => { delete process.env.TRUST_PROXY; });
  const login = await start(context);
  const first = { "X-Forwarded-For": "203.0.113.1" };
  for (let attempt = 0; attempt < 100; attempt++) assert.equal(await login("inválido", "", first), 400);
  assert.equal(await login("a@sincro.test", password, first), 429);
  assert.equal(await login("a@sincro.test", password, { "X-Forwarded-For": "203.0.113.2" }), 200);
});
