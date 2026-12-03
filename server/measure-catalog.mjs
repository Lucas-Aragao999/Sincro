// Mede consultas reais com dados sintéticos no Compose de QA.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { performance } from "node:perf_hooks";
import process from "node:process";
import { pool } from "./db.js";
import { hashPassword } from "./password.js";

assert.equal(process.env.APP_ORIGIN, "http://127.0.0.1:34785", "Use o Compose isolado da porta 34785.");
const base = "http://127.0.0.1:34781";
const email = `medicao-${randomUUID()}@sincro.test`;
const password = randomUUID();
const [{ id: studentId }] = (await pool.query("SELECT id FROM users WHERE email = 'aluno@sincro.test' AND role = 'aluno'")).rows;

try {
  const [{ id }] = (await pool.query(
    "INSERT INTO users (email, name, role, password_hash) VALUES ($1, 'Professor sintético', 'professor', $2) RETURNING id",
    [email, await hashPassword(password)],
  )).rows;
  const [{ id: classId }] = (await pool.query(
    "INSERT INTO classes (owner_id, name, code) VALUES ($1, 'Turma sintética', $2) RETURNING id", [id, randomUUID()],
  )).rows;
  await pool.query("INSERT INTO class_memberships (class_id, student_id) VALUES ($1, $2)", [classId, studentId]);
  const login = await fetch(base + "/api/auth/login", {
    method: "POST",
    headers: { Origin: process.env.APP_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  assert.equal(login.status, 200);
  const headers = { Cookie: login.headers.getSetCookie().at(-1).split(";")[0] };
  let previous = 0;
  for (const total of [20, 100, 500]) {
    await pool.query(
      `WITH inserted AS (
         INSERT INTO activities (id, class_id, title, instructions, deadline)
         SELECT gen_random_uuid(), $1, 'Atividade ' || n, 'Instruções de teste', now() + n * interval '1 minute'
         FROM generate_series($2::int, $3::int) AS n RETURNING id
       )
       INSERT INTO deliveries (activity_id, student_id, body)
       SELECT id, $4, repeat('a', 1024) FROM inserted`, [classId, previous + 1, total, studentId],
    );
    previous = total;
    for (const [mode, suffix] of [["completo", ""], ["resumo", "?summary=1"]]) {
      const url = base + "/api/classes" + suffix;
      const warmup = await fetch(url, { headers });
      await warmup.arrayBuffer();
      const durations = [];
      let bytes = 0;
      for (let index = 0; index < 20; index++) {
        const start = performance.now();
        const response = await fetch(url, { headers });
        const payload = await response.arrayBuffer();
        assert.equal(response.status, 200);
        durations.push(performance.now() - start);
        bytes = payload.byteLength;
      }
      durations.sort((first, second) => first - second);
      console.log(JSON.stringify({ total, mode, bytes, p50Ms: +durations[9].toFixed(2), p95Ms: +durations[18].toFixed(2), requests: durations.length }));
    }
  }
} finally {
  await pool.query("DELETE FROM users WHERE email = $1", [email]);
  await pool.end();
}
