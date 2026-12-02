// Verifica o identificador e a lista de campos permitidos no log HTTP.
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { test } from "node:test";
import { requestLog } from "./request-log.js";

test("registra status e duração sem incluir entrada ou credenciais", () => {
  const entries = [];
  const headers = new Map();
  const response = Object.assign(new EventEmitter(), {
    statusCode: 403,
    set: (name, value) => headers.set(name, value),
  });
  let continued = false;
  requestLog((entry) => entries.push(entry))(
    { method: "POST", url: "/api/classes/join?private=1", headers: { cookie: "private" }, body: { code: "private" } },
    response,
    () => { continued = true; },
  );
  assert.ok(continued);
  assert.equal(entries.length, 0);
  response.emit("finish");
  const [entry] = entries;
  assert.match(entry.requestId, /^[0-9a-f-]{36}$/);
  assert.equal(headers.get("X-Request-Id"), entry.requestId);
  assert.equal(entry.status, 403);
  assert.equal(entry.method, "POST");
  assert.ok(entry.durationMs >= 0);
  assert.deepEqual(Object.keys(entry).sort(), ["durationMs", "method", "requestId", "status"]);
});
