// Verifica que as contas públicas do seed não podem ter a senha trocada.
import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp, demoAccounts } from "./app.js";

test("contas de demonstração recusam a troca de senha antes de consultar a senha", async (context) => {
  const queries = [];
  const pool = {
    query: async (sql) => {
      queries.push(sql);
      return { rows: [{ id: 1, email: demoAccounts[0], name: "Demo", role: "aluno", expires_at: new Date(Date.now() + 60_000) }] };
    },
  };
  const server = createApp(pool, { log: () => {} }).listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(origin + "/api/auth/password", {
    method: "POST",
    headers: { Origin: process.env.APP_ORIGIN || origin, "Content-Type": "application/json", Cookie: `sincro_session=${"a".repeat(64)}` },
    body: JSON.stringify({ current: "sincro-demo", next: "outra-senha" }),
  });
  assert.equal(response.status, 403);
  assert.equal((await response.json()).code, "DEMO_ACCOUNT");
  assert.equal(queries.length, 1);
});
