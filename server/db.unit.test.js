// Verifica que a perda de uma conexão ociosa não encerra o processo.
import assert from "node:assert/strict";
import { test } from "node:test";

test("erro em conexão ociosa é registrado sem derrubar a API", async (context) => {
  process.env.DATABASE_URL ||= "postgres://teste@127.0.0.1:1/teste";
  const { pool } = await import("./db.js");
  context.after(() => pool.end());
  const log = context.mock.method(console, "error", () => {});
  const failure = Object.assign(new Error("mensagem interna"), { code: "57P01" });
  assert.doesNotThrow(() => pool.emit("error", failure));
  assert.equal(log.mock.callCount(), 1);
  assert.match(log.mock.calls[0].arguments[0], /57P01/);
  assert.doesNotMatch(log.mock.calls[0].arguments[0], /mensagem interna/);
});
