// Define a listagem, a criação e a matrícula com escopo por perfil.
import { activityDeadline, activityStatus, requiredText } from "./activity-rules.js";
import { generateClassCode, normalizeClassCode } from "./class-code.js";
import { createRateLimit } from "./rate-limit.js";

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

// Registra as operações que exigem uma sessão consultada pelo servidor.
export function registerClasses(app, pool) {
  // shortcut: o limite vale por instância, usar armazenamento compartilhado se houver réplicas.
  const joinLimit = createRateLimit();

  // Aplica o mesmo escopo de autorização à coleção e ao detalhe da turma.
  async function readClasses({ id, role }, classId = null) {
    const { rows } = role === "professor"
      ? await pool.query(
        `SELECT c.id, c.name, c.code, roster.members, roster."memberNames"
         FROM classes c CROSS JOIN LATERAL (
           SELECT COALESCE(array_agg(u.email ORDER BY u.email), '{}') AS members,
                  COALESCE(jsonb_object_agg(u.email, u.name), '{}') AS "memberNames"
           FROM class_memberships m JOIN users u ON u.id = m.student_id WHERE m.class_id = c.id
         ) roster WHERE c.owner_id = $1 AND ($2::uuid IS NULL OR c.id = $2) ORDER BY c.name, c.id`, [id, classId],
      )
      : await pool.query(
        `SELECT c.id, c.name, u.name AS "teacherName" FROM class_memberships m
         JOIN classes c ON c.id = m.class_id JOIN users u ON u.id = c.owner_id
         WHERE m.student_id = $1 AND ($2::uuid IS NULL OR c.id = $2) ORDER BY c.name, c.id`, [id, classId],
      );
    return rows;
  }

  // Limita a leitura das respostas aos alunos autorizados em cada turma.
  async function readActivities({ id, role }, classIds, activityId = null, summary = false) {
    const { rows: activities } = await pool.query(
      `SELECT a.id, a.class_id AS "classId", a.title, a.instructions, a.deadline,
         COALESCE((
           SELECT jsonb_object_agg(u.email, CASE WHEN $5::boolean THEN jsonb_build_object('createdAt', d.created_at)
                ELSE jsonb_build_object('body', d.body, 'createdAt', d.created_at) END)
           FROM deliveries d JOIN users u ON u.id = d.student_id
           JOIN class_memberships m ON m.class_id = a.class_id AND m.student_id = d.student_id
           WHERE d.activity_id = a.id AND ($2::boolean OR d.student_id = $3)
         ), '{}') AS deliveries
       FROM activities a WHERE a.class_id = ANY($1::uuid[])
         AND ($4::uuid IS NULL OR a.id = $4) ORDER BY a.deadline, a.id`,
      [classIds, role === "professor", id, activityId, summary],
    );
    return activities;
  }

  app.get("/api/classes", async (request, response) => {
    const user = response.locals.user;
    const classes = await readClasses(user);
    response.json({ classes, activities: await readActivities(user, classes.map((item) => item.id), null, request.query.summary === "1") });
  });

  app.get("/api/classes/agenda", async (_request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "aluno") return response.status(403).json({ code: "FORBIDDEN" });
    const { rows: activities } = await pool.query(
      `SELECT a.id, c.id AS "classId", c.name AS "className", a.title, a.deadline,
         d.created_at AS "deliveredAt"
       FROM class_memberships m JOIN classes c ON c.id = m.class_id
       JOIN activities a ON a.class_id = c.id
       LEFT JOIN deliveries d ON d.activity_id = a.id AND d.student_id = m.student_id
       WHERE m.student_id = $1 ORDER BY a.deadline, a.id`,
      [id],
    );
    const now = Date.now();
    response.json({ activities: activities.map(({ deliveredAt, ...activity }) => ({
      ...activity, status: activityStatus(activity.deadline, deliveredAt, now),
    })) });
  });

  app.get("/api/classes/:classId", async (request, response) => {
    const { classId } = request.params;
    if (!uuid.test(classId)) return response.status(404).json({ code: "NOT_FOUND" });
    const user = response.locals.user;
    const [group] = await readClasses(user, classId);
    if (!group) return response.status(404).json({ code: "NOT_FOUND" });
    response.json({ class: group, activities: await readActivities(user, [classId]) });
  });

  app.get("/api/classes/:classId/activities/:activityId", async (request, response) => {
    const { classId, activityId } = request.params;
    if (!uuid.test(classId) || !uuid.test(activityId)) return response.status(404).json({ code: "NOT_FOUND" });
    const user = response.locals.user;
    const [group] = await readClasses(user, classId);
    if (!group) return response.status(404).json({ code: "NOT_FOUND" });
    const [activity] = await readActivities(user, [classId], activityId, request.query.summary === "1");
    if (!activity) return response.status(404).json({ code: "NOT_FOUND" });
    response.json({ class: group, activity });
  });

  app.post("/api/classes", async (request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "professor") return response.status(403).json({ code: "FORBIDDEN" });
    const name = requiredText(request.body?.name, 120);
    if (!name) return response.status(400).json({ code: "INVALID_INPUT" });
    // Com 31^8 combinações a colisão é rara; ao ocorrer, sorteia outro código.
    for (let attempt = 0; ; attempt++) {
      try {
        const { rows: [group] } = await pool.query(
          "INSERT INTO classes (owner_id, name, code) VALUES ($1, $2, $3) RETURNING id, name, code",
          [id, name, generateClassCode()],
        );
        return response.status(201).json({ class: { ...group, members: [], memberNames: {} } });
      } catch (error) {
        if (error.code !== "23505" || attempt >= 4) throw error;
      }
    }
  });

  app.post("/api/classes/join", async (request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "aluno") return response.status(403).json({ code: "FORBIDDEN" });
    const retryAfter = joinLimit(id);
    if (retryAfter) return response.set("Retry-After", String(retryAfter)).status(429).json({ code: "RATE_LIMITED" });
    const code = normalizeClassCode(request.body?.code);
    if (!code) return response.status(404).json({ code: "INVALID_CODE" });
    const { rows: [group] } = await pool.query(
      `WITH target AS (SELECT c.id, c.name, u.name AS "teacherName" FROM classes c
                       JOIN users u ON u.id = c.owner_id WHERE c.code = $1),
       enrolled AS (INSERT INTO class_memberships (class_id, student_id)
                    SELECT id, $2 FROM target ON CONFLICT DO NOTHING RETURNING class_id)
       SELECT target.*, EXISTS (SELECT 1 FROM enrolled) AS joined FROM target`,
      [code, id],
    );
    if (!group) return response.status(404).json({ code: "INVALID_CODE" });
    const { joined, ...classInfo } = group;
    response.status(joined ? 201 : 409).json({ class: classInfo });
  });

  app.post("/api/classes/:classId/activities", async (request, response) => {
    const user = response.locals.user;
    if (user.role !== "professor") return response.status(403).json({ code: "FORBIDDEN" });
    const { classId } = request.params;
    if (!uuid.test(classId)) return response.status(404).json({ code: "NOT_FOUND" });
    const { id, title, instructions, date, time } = request.body ?? {};
    const normalizedTitle = requiredText(title, 120);
    const normalizedInstructions = requiredText(instructions, 5000);
    const deadline = activityDeadline(date, time);
    if (typeof id !== "string" || !uuid.test(id) || !normalizedTitle || !normalizedInstructions || !deadline) {
      return response.status(400).json({ code: "INVALID_INPUT" });
    }

    const { rows: [activity] } = await pool.query(
      `INSERT INTO activities (id, class_id, title, instructions, deadline)
       SELECT $1, c.id, $4, $5, $6::timestamp AT TIME ZONE 'America/Sao_Paulo'
       FROM classes c WHERE c.id = $2 AND c.owner_id = $3
       ON CONFLICT (id) DO UPDATE SET id = EXCLUDED.id
       WHERE activities.class_id = EXCLUDED.class_id AND activities.title = EXCLUDED.title
         AND activities.instructions = EXCLUDED.instructions AND activities.deadline = EXCLUDED.deadline
       RETURNING id, class_id AS "classId", title, instructions, deadline`,
      [id, classId, user.id, normalizedTitle, normalizedInstructions, deadline],
    );
    if (!activity) return response.status(404).json({ code: "NOT_FOUND" });
    response.status(201).json({ activity });
  });

  // Grava apenas para aluno matriculado e devolve a primeira entrega mesmo em reenvios concorrentes.
  app.post("/api/classes/:classId/activities/:activityId/delivery", async (request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "aluno") return response.status(403).json({ code: "FORBIDDEN" });
    const { classId, activityId } = request.params;
    if (!uuid.test(classId) || !uuid.test(activityId)) return response.status(404).json({ code: "NOT_FOUND" });
    const body = requiredText(request.body?.body, 10000);
    if (!body) {
      return response.status(400).json({ code: "INVALID_INPUT" });
    }

    const { rows: [result] } = await pool.query(
      `INSERT INTO deliveries (activity_id, student_id, body)
       SELECT a.id, m.student_id, $4 FROM activities a
       JOIN class_memberships m ON m.class_id = a.class_id
       WHERE a.id = $1 AND a.class_id = $2 AND m.student_id = $3
       ON CONFLICT (activity_id, student_id) DO UPDATE SET body = deliveries.body
       RETURNING jsonb_build_object('body', body, 'createdAt', created_at) AS delivery`,
      [activityId, classId, id, body],
    );
    if (!result) return response.status(404).json({ code: "NOT_FOUND" });
    response.json(result);
  });

  // Libera a gestão apenas ao professor; o dono da turma é conferido em cada consulta.
  function teacherIds(request, response) {
    const { id, role } = response.locals.user;
    if (role !== "professor") {
      response.status(403).json({ code: "FORBIDDEN" });
      return null;
    }
    const { classId, activityId } = request.params;
    if (!uuid.test(classId) || (activityId !== undefined && !uuid.test(activityId))) {
      response.status(404).json({ code: "NOT_FOUND" });
      return null;
    }
    return { ownerId: id, classId, activityId };
  }

  app.patch("/api/classes/:classId", async (request, response) => {
    const ids = teacherIds(request, response);
    if (!ids) return;
    const name = requiredText(request.body?.name, 120);
    if (!name) return response.status(400).json({ code: "INVALID_INPUT" });
    const { rows: [group] } = await pool.query(
      "UPDATE classes SET name = $3 WHERE id = $1 AND owner_id = $2 RETURNING id, name",
      [ids.classId, ids.ownerId, name],
    );
    if (!group) return response.status(404).json({ code: "NOT_FOUND" });
    response.json({ class: group });
  });

  // Remove a turma com atividades, matrículas e entregas por cascata.
  app.delete("/api/classes/:classId", async (request, response) => {
    const ids = teacherIds(request, response);
    if (!ids) return;
    const { rowCount } = await pool.query("DELETE FROM classes WHERE id = $1 AND owner_id = $2", [ids.classId, ids.ownerId]);
    response.sendStatus(rowCount ? 204 : 404);
  });

  // Desfaz a matrícula; as entregas ficam guardadas e voltam se o aluno reingressar.
  app.delete("/api/classes/:classId/members/:email", async (request, response) => {
    const ids = teacherIds(request, response);
    if (!ids) return;
    const email = request.params.email.toLowerCase();
    const { rowCount } = await pool.query(
      `DELETE FROM class_memberships m USING classes c, users u
       WHERE m.class_id = c.id AND m.student_id = u.id AND c.id = $1 AND c.owner_id = $2 AND u.email = $3`,
      [ids.classId, ids.ownerId, email],
    );
    response.sendStatus(rowCount ? 204 : 404);
  });

  app.patch("/api/classes/:classId/activities/:activityId", async (request, response) => {
    const ids = teacherIds(request, response);
    if (!ids) return;
    const { title, instructions, date, time } = request.body ?? {};
    const normalizedTitle = requiredText(title, 120);
    const normalizedInstructions = requiredText(instructions, 5000);
    const deadline = activityDeadline(date, time);
    if (!normalizedTitle || !normalizedInstructions || !deadline) return response.status(400).json({ code: "INVALID_INPUT" });
    const { rows: [activity] } = await pool.query(
      `UPDATE activities a SET title = $4, instructions = $5, deadline = $6::timestamp AT TIME ZONE 'America/Sao_Paulo'
       FROM classes c WHERE a.id = $1 AND a.class_id = $2 AND c.id = a.class_id AND c.owner_id = $3
       RETURNING a.id, a.class_id AS "classId", a.title, a.instructions, a.deadline`,
      [ids.activityId, ids.classId, ids.ownerId, normalizedTitle, normalizedInstructions, deadline],
    );
    if (!activity) return response.status(404).json({ code: "NOT_FOUND" });
    response.json({ activity });
  });

  // Remove a atividade e as entregas dela por cascata.
  app.delete("/api/classes/:classId/activities/:activityId", async (request, response) => {
    const ids = teacherIds(request, response);
    if (!ids) return;
    const { rowCount } = await pool.query(
      `DELETE FROM activities a USING classes c
       WHERE a.id = $1 AND a.class_id = $2 AND c.id = a.class_id AND c.owner_id = $3`,
      [ids.activityId, ids.classId, ids.ownerId],
    );
    response.sendStatus(rowCount ? 204 : 404);
  });
}
