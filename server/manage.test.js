// Exercita a gestão de turmas, atividades, matrículas e senha contra um PostgreSQL de teste já migrado.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";
import { pool } from "./db.js";
import { hashPassword } from "./password.js";

test("professor edita e exclui o que é seu; aluno troca a própria senha", async (context) => {
  const app = createApp(pool, { log: () => {} });
  const runId = randomUUID();
  const password = randomUUID();
  const roles = ["professor", "professor", "aluno"];
  const emails = roles.map((role, index) => `gestao-${role}-${index}-${runId}@sincro.test`);
  const server = app.listen(0, "127.0.0.1");
  context.after(async () => {
    try {
      await new Promise((resolve) => server.close(resolve));
      await pool.query("DELETE FROM users WHERE email = ANY($1)", [emails]);
    } finally {
      await pool.end();
    }
  });
  await once(server, "listening");
  for (const [index, role] of roles.entries()) {
    await pool.query("INSERT INTO users (email, name, role, password_hash) VALUES ($1, $2, $3, $4)", [
      emails[index], `Gestão ${index}`, role, await hashPassword(password),
    ]);
  }
  const origin = `http://127.0.0.1:${server.address().port}`;
  const expectedOrigin = process.env.APP_ORIGIN || origin;
  const send = (path, { method = "GET", cookie, body, headers } = {}) => fetch(origin + path, {
    method,
    headers: { Origin: expectedOrigin, "Content-Type": "application/json", ...(cookie && { Cookie: cookie }), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  const login = async (email, secret = password) => {
    const response = await send("/api/auth/login", { method: "POST", body: { email, password: secret } });
    return { status: response.status, cookie: response.headers.get("set-cookie")?.split(";")[0] };
  };
  const [owner, other, student] = await Promise.all(emails.map(async (email) => (await login(email)).cookie));
  const json = async (response) => ({ status: response.status, ...(response.status === 204 ? {} : await response.json()) });

  const group = (await json(await send("/api/classes", { method: "POST", cookie: owner, body: { name: "Turma original" } }))).class;
  const classPath = `/api/classes/${group.id}`;
  assert.equal((await send("/api/classes/join", { method: "POST", cookie: student, body: { code: group.code } })).status, 201);
  const activity = { id: randomUUID(), title: "Original", instructions: "Faça.", date: "2099-01-01", time: "10:00" };
  assert.equal((await send(classPath + "/activities", { method: "POST", cookie: owner, body: activity })).status, 201);
  const activityPath = `${classPath}/activities/${activity.id}`;
  const delivered = await send(activityPath + "/delivery", { method: "POST", cookie: student, body: { body: "Minha entrega" } });
  assert.equal(delivered.status, 200);

  // Renomeia a turma somente pelo dono e com um nome válido.
  assert.equal((await send(classPath, { method: "PATCH", cookie: owner, body: { name: "Sem origem" }, headers: { Origin: "https://example.test" } })).status, 403);
  assert.equal((await send(classPath, { method: "PATCH", cookie: student, body: { name: "Aluno" } })).status, 403);
  assert.equal((await send(classPath, { method: "PATCH", cookie: other, body: { name: "Outro" } })).status, 404);
  assert.equal((await send(classPath, { method: "PATCH", cookie: owner, body: { name: "  " } })).status, 400);
  assert.deepEqual(await json(await send(classPath, { method: "PATCH", cookie: owner, body: { name: " Turma renomeada " } })),
    { status: 200, class: { id: group.id, name: "Turma renomeada" } });
  assert.equal((await json(await send("/api/classes", { cookie: student }))).classes[0].name, "Turma renomeada");

  // Edita a atividade preservando a entrega já feita.
  const edit = { title: "Editada", instructions: "Faça de novo.", date: "2099-02-01", time: "08:15" };
  assert.equal((await send(activityPath, { method: "PATCH", cookie: other, body: edit })).status, 404);
  assert.equal((await send(activityPath, { method: "PATCH", cookie: owner, body: { ...edit, date: "2099-02-30" } })).status, 400);
  const edited = await json(await send(activityPath, { method: "PATCH", cookie: owner, body: edit }));
  assert.equal(edited.activity.title, "Editada");
  assert.equal(edited.activity.deadline, "2099-02-01T11:15:00.000Z");
  const studentView = (await json(await send(activityPath, { cookie: student }))).activity;
  assert.equal(studentView.title, "Editada");
  assert.equal(studentView.deliveries[emails[2]].body, "Minha entrega");

  // Remove o aluno; as entregas ficam guardadas e voltam no reingresso.
  const memberPath = `${classPath}/members/${encodeURIComponent(emails[2].toUpperCase())}`;
  assert.equal((await send(memberPath, { method: "DELETE", cookie: other })).status, 404);
  assert.equal((await send(memberPath, { method: "DELETE", cookie: owner })).status, 204);
  assert.equal((await send(memberPath, { method: "DELETE", cookie: owner })).status, 404);
  assert.deepEqual((await json(await send("/api/classes", { cookie: student }))).classes, []);
  assert.equal((await send(activityPath, { cookie: student })).status, 404);
  assert.deepEqual((await json(await send(classPath, { cookie: owner }))).class.members, []);
  assert.equal((await send("/api/classes/join", { method: "POST", cookie: student, body: { code: group.code } })).status, 201);
  assert.equal((await json(await send(activityPath, { cookie: student }))).activity.deliveries[emails[2]].body, "Minha entrega");

  // Exclui a atividade e, por fim, a turma, com as linhas dependentes.
  assert.equal((await send(activityPath, { method: "DELETE", cookie: student })).status, 403);
  assert.equal((await send(activityPath, { method: "DELETE", cookie: other })).status, 404);
  assert.equal((await send(activityPath, { method: "DELETE", cookie: owner })).status, 204);
  assert.equal((await send(activityPath, { method: "DELETE", cookie: owner })).status, 404);
  const { rows: [{ count: deliveries }] } = await pool.query("SELECT count(*)::int AS count FROM deliveries WHERE activity_id = $1", [activity.id]);
  assert.equal(deliveries, 0);
  assert.equal((await send(classPath, { method: "DELETE", cookie: other })).status, 404);
  assert.equal((await send(classPath, { method: "DELETE", cookie: owner })).status, 204);
  assert.equal((await send(classPath, { cookie: owner })).status, 404);
  assert.deepEqual((await json(await send("/api/classes", { cookie: student }))).classes, []);
  const { rows: [{ count: memberships }] } = await pool.query("SELECT count(*)::int AS count FROM class_memberships WHERE class_id = $1", [group.id]);
  assert.equal(memberships, 0);

  // Troca a senha, mantém a sessão atual e encerra as demais.
  const secondSession = (await login(emails[2])).cookie;
  const change = (body, cookie = student) => send("/api/auth/password", { method: "POST", cookie, body });
  assert.equal((await change({ current: password, next: "nova-senha-1" }, null)).status, 401);
  assert.equal((await change({ current: password, next: "curta" })).status, 400);
  assert.equal((await change({ current: password, next: password })).status, 400);
  assert.equal((await json(await change({ current: "errada", next: "nova-senha-1" }))).code, "WRONG_PASSWORD");
  assert.equal((await change({ current: password, next: "nova-senha-1" })).status, 204);
  assert.equal((await send("/api/auth/session", { cookie: student })).status, 200);
  assert.equal((await send("/api/auth/session", { cookie: secondSession })).status, 401);
  assert.equal((await login(emails[2])).status, 401);
  assert.equal((await login(emails[2], "nova-senha-1")).status, 200);
});
