// Verifica limites de janela e de memória sem esperar o relógio real.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createRateLimit } from "./rate-limit.js";

test("U06: bloqueia a primeira tentativa acima do limite e libera na próxima janela", () => {
  const attempt = createRateLimit({ limit: 2, windowMs: 60_000 });
  assert.equal(attempt("conta", 0), 0);
  assert.equal(attempt("conta", 1), 0);
  assert.equal(attempt("conta", 59_900), 1);
  assert.equal(attempt("conta", 60_000), 0);
});

test("U07: limita novas chaves sem misturar as tentativas das chaves conhecidas", () => {
  const attempt = createRateLimit({ limit: 2, windowMs: 60_000, maxKeys: 2 });
  assert.equal(attempt("a", 0), 0);
  assert.equal(attempt("a", 0), 0);
  assert.equal(attempt("b", 0), 0);
  assert.equal(attempt("c", 0), 60);
  assert.equal(attempt("b", 0), 0);
  assert.equal(attempt("b", 0), 60);
  assert.equal(attempt("c", 60_000), 0);
});
