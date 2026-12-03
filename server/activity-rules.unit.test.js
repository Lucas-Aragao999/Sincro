// Verifica regras de data, campos e estados sem banco.
import assert from "node:assert/strict";
import { test } from "node:test";
import { activityDeadline, activityStatus, requiredText } from "./activity-rules.js";

test("aceita somente uma data e hora de calendário válidas", () => {
  assert.equal(activityDeadline("2028-02-29", "23:30"), "2028-02-29T23:30");
  for (const [date, time] of [["2027-02-29", "23:30"], ["0000-01-01", "12:00"], ["2028-02-29", "24:00"], [null, "12:00"]]) {
    assert.equal(activityDeadline(date, time), null);
  }
});

test("normaliza texto obrigatório e rejeita limites e caracteres inválidos", () => {
  assert.equal(requiredText("  abc  ", 3), "abc");
  for (const value of ["   ", "abcd", "a\0b", null]) assert.equal(requiredText(value, 3), null);
});

test("deriva estado com base no prazo e dá prioridade à entrega", () => {
  const now = Date.parse("2026-12-02T12:00Z");
  assert.equal(activityStatus("2026-12-02T12:00Z", false, now), "Pendente");
  assert.equal(activityStatus("2026-12-02T11:59Z", false, now), "Atrasada");
  assert.equal(activityStatus("2026-12-02T11:59Z", "2026-12-02T11:59Z", now), "Entregue");
  assert.equal(activityStatus("2026-12-02T11:59Z", "2026-12-02T12:00Z", now), "Entregue com atraso");
  assert.equal(activityStatus("2026-12-02T13:00Z", "2026-12-02T11:00Z", now), "Entregue");
  assert.equal(activityStatus(new Date(now + 1), false, now + 1), "Pendente");
});
