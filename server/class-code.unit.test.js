// Verifica o formato dos códigos de ingresso novos e antigos.
import assert from "node:assert/strict";
import { test } from "node:test";
import { generateClassCode, normalizeClassCode } from "./class-code.js";

test("gera 8 caracteres sem letras e números ambíguos", () => {
  for (let attempt = 0; attempt < 500; attempt++) {
    const code = generateClassCode();
    assert.match(code, /^[A-HJKMNP-Z2-9]{8}$/);
    assert.equal(normalizeClassCode(code), code);
  }
});

test("normaliza a digitação e mantém os códigos antigos", () => {
  assert.equal(normalizeClassCode(" abcd-efgh "), "ABCDEFGH");
  assert.equal(normalizeClassCode("7a472f8e7dcd43c6"), "7A472F8E7DCD43C6");
  for (const value of ["ABCDEFG", "ABCDEFGHJ", "ABCDEFGI", "ABCD0FGH", "ZZZZZZZZZZZZZZZZ", null, 12345678]) {
    assert.equal(normalizeClassCode(value), null);
  }
});
