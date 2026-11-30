// Define a listagem, a criação e a matrícula com escopo por perfil.
import { randomBytes } from "node:crypto";

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

// Registra as operações que exigem uma sessão consultada pelo servidor.
export function registerClasses(app, pool) {
  app.get("/api/classes", async (_request, response) => {
    const { id, role } = response.locals.user;
    const { rows } = role === "professor"
      ? await pool.query(
        `SELECT c.id, c.name, c.code, ARRAY(SELECT u.email FROM class_memberships m
         JOIN users u ON u.id = m.student_id WHERE m.class_id = c.id ORDER BY u.email) AS members
         FROM classes c WHERE c.owner_id = $1 ORDER BY c.name, c.id`, [id],
      )
      : await pool.query(
        `SELECT c.id, c.name, u.name AS "teacherName" FROM class_memberships m
         JOIN classes c ON c.id = m.class_id JOIN users u ON u.id = c.owner_id
         WHERE m.student_id = $1 ORDER BY c.name, c.id`, [id],
      );
    const { rows: activities } = await pool.query(
      `SELECT id, class_id AS "classId", title, instructions, deadline
       FROM activities WHERE class_id = ANY($1::uuid[]) ORDER BY deadline, id`,
      [rows.map((item) => item.id)],
    );
    response.json({ classes: rows, activities });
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
}
