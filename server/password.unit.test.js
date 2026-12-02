// Confere a derivação de senha e a rejeição de formatos inválidos.
import assert from "node:assert/strict";
import { test } from "node:test";
import { hashPassword, verifyPassword } from "./password.js";

test("U04: usa salts distintos e valida somente a senha correta", async () => {
  const first = await hashPassword("senha fictícia");
  const second = await hashPassword("senha fictícia");
  assert.notEqual(first.split(":")[0], second.split(":")[0]);
  assert.equal(await verifyPassword("senha fictícia", first), true);
  assert.equal(await verifyPassword("outra senha", first), false);
  assert.equal(await verifyPassword("senha fictícia", "malformado"), false);
});
