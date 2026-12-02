// Define a listagem, a criação e a matrícula com escopo por perfil.
import { randomBytes } from "node:crypto";

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

// Registra as operações que exigem uma sessão consultada pelo servidor.
export function registerClasses(app, pool) {
  const attempts = new Map();
  let resetAt = 0;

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
  async function readActivities({ id, role }, classIds, activityId = null) {
    // shortcut: o catálogo inclui os textos autorizados, separar a leitura por atividade se o volume crescer.
    const { rows: activities } = await pool.query(
      `SELECT a.id, a.class_id AS "classId", a.title, a.instructions, a.deadline,
         COALESCE((
           SELECT jsonb_object_agg(u.email, jsonb_build_object('body', d.body, 'createdAt', d.created_at))
           FROM deliveries d JOIN users u ON u.id = d.student_id
           JOIN class_memberships m ON m.class_id = a.class_id AND m.student_id = d.student_id
           WHERE d.activity_id = a.id AND ($2::boolean OR d.student_id = $3)
         ), '{}') AS deliveries
       FROM activities a WHERE a.class_id = ANY($1::uuid[])
         AND ($4::uuid IS NULL OR a.id = $4) ORDER BY a.deadline, a.id`,
      [classIds, role === "professor", id, activityId],
    );
    return activities;
  }

  app.get("/api/classes", async (_request, response) => {
    const user = response.locals.user;
    const classes = await readClasses(user);
    response.json({ classes, activities: await readActivities(user, classes.map((item) => item.id)) });
  });

  app.get("/api/classes/agenda", async (_request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "aluno") return response.status(403).json({ code: "FORBIDDEN" });
    const { rows: activities } = await pool.query(
      `SELECT a.id, c.id AS "classId", c.name AS "className", a.title, a.deadline,
         CASE WHEN d.activity_id IS NOT NULL THEN 'Entregue'
              WHEN a.deadline < now() THEN 'Atrasada'
              ELSE 'Pendente' END AS status
       FROM class_memberships m JOIN classes c ON c.id = m.class_id
       JOIN activities a ON a.class_id = c.id
       LEFT JOIN deliveries d ON d.activity_id = a.id AND d.student_id = m.student_id
       WHERE m.student_id = $1 ORDER BY a.deadline, a.id`,
      [id],
    );
    response.json({ activities });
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
    const [activity] = await readActivities(user, [classId], activityId);
    if (!activity) return response.status(404).json({ code: "NOT_FOUND" });
    response.json({ class: group, activity });
  });

  app.post("/api/classes", async (request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "professor") return response.status(403).json({ code: "FORBIDDEN" });
    const name = typeof request.body?.name === "string" ? request.body.name.trim() : "";
    if (!name || name.length > 120) return response.status(400).json({ code: "INVALID_INPUT" });
    const code = randomBytes(8).toString("hex").toUpperCase();
    const { rows: [group] } = await pool.query(
      "INSERT INTO classes (owner_id, name, code) VALUES ($1, $2, $3) RETURNING id, name, code",
      [id, name, code],
    );
    response.status(201).json({ class: { ...group, members: [] } });
  });

  app.post("/api/classes/join", async (request, response) => {
    const { id, role } = response.locals.user;
    if (role !== "aluno") return response.status(403).json({ code: "FORBIDDEN" });
    // shortcut: o limite vale por instância, usar armazenamento compartilhado se houver réplicas.
    const now = Date.now();
    if (now >= resetAt) {
      attempts.clear();
      resetAt = now + 60_000;
    }
    const count = attempts.get(id) ?? 0;
    if (count >= 10 || (!attempts.has(id) && attempts.size >= 10000)) {
      return response.set("Retry-After", String(Math.ceil((resetAt - now) / 1000)))
        .status(429).json({ code: "RATE_LIMITED" });
    }
    attempts.set(id, count + 1);
    const code = typeof request.body?.code === "string" ? request.body.code.trim().toUpperCase() : "";
    if (!/^[A-F0-9]{16}$/.test(code)) return response.status(404).json({ code: "INVALID_CODE" });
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
    const parsedDate = new Date(typeof date === "string" ? `${date}T00:00:00Z` : NaN);
    if (typeof id !== "string" || !uuid.test(id) ||
        typeof title !== "string" || !title.trim() || title.trim().length > 120 ||
        typeof instructions !== "string" || !instructions.trim() || instructions.trim().length > 5000 ||
        typeof date !== "string" || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(parsedDate.getTime()) || !parsedDate.toISOString().startsWith(date + "T") ||
        typeof time !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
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
      [id, classId, user.id, title.trim(), instructions.trim(), `${date}T${time}`],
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
    const body = typeof request.body?.body === "string" ? request.body.body.trim() : "";
    if (!body || body.length > 10000 || body.includes("\0")) {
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
}
