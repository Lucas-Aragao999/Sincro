// Simula a API no navegador para as hospedagens estáticas, com contas e dados fictícios.
export const staticDemo = ["pages", "vercel"].includes(import.meta.env.MODE);

const accounts = Object.assign(Object.create(null), {
  "aluno@sincro.test": { name: "Marina Oliveira", role: "aluno" },
  "professor@sincro.test": { name: "Rafael Almeida", role: "professor" },
});
const teacherName = accounts["professor@sincro.test"].name;
const userKey = "sincro-demo-user";
const dataKey = "sincro-demo-data";
const fallback = {
  classes: [{ id: "ds", name: "Desenvolvimento de Sistemas", code: "SINCRO", members: ["aluno@sincro.test"] }],
  activities: [{ id: "diagrama", classId: "ds", title: "Diagrama de casos de uso", instructions: "Modele os principais casos de uso do projeto.", deadline: new Date(Date.now() + 86400000).toISOString(), deliveries: {} }],
};

const reply = (status, body = {}) => ({ ...body, status });
// Segue o formato de server/class-code.js: 8 caracteres sem 0, O, 1, I e L.
const codeAlphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const classCode = () => Array.from(crypto.getRandomValues(new Uint32Array(8)), (value) => codeAlphabet[value % codeAlphabet.length]).join("");
const text = (value, limit) => typeof value === "string" && value.trim() && value.trim().length <= limit ? value.trim() : null;

// Lê os dados salvos neste navegador ou começa pela turma de exemplo.
function readData() {
  try {
    return JSON.parse(localStorage.getItem(dataKey)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Mostra a cada perfil o mesmo recorte que a API devolveria.
function visibleTo(data, { email, role }) {
  const teacher = role === "professor";
  const classes = data.classes
    .filter((group) => teacher || group.members.includes(email))
    .map((group) => teacher
      ? { ...group, memberNames: Object.fromEntries(group.members.map((member) => [member, accounts[member]?.name ?? member])) }
      : { id: group.id, name: group.name, teacherName })
    .sort((first, second) => first.name.localeCompare(second.name, "pt-BR"));
  const ids = new Set(classes.map((group) => group.id));
  const activities = data.activities
    .filter((item) => ids.has(item.classId))
    .map((item) => {
      if (teacher) return item;
      const own = item.deliveries?.[email];
      return { ...item, deliveries: own ? { [email]: own } : {} };
    })
    .sort((first, second) => first.deadline.localeCompare(second.deadline));
  return { classes, activities };
}

// Atende login, sessão e saída com as duas contas fictícias.
function auth(action, body = {}) {
  if (action === "logout") {
    sessionStorage.removeItem(userKey);
    return reply(204);
  }
  if (action === "password") {
    // As duas contas fictícias são públicas, como no servidor.
    return accounts[sessionStorage.getItem(userKey)] ? reply(403, { code: "DEMO_ACCOUNT" }) : reply(401, { code: "NO_SESSION" });
  }
  const email = action === "login" ? body.email : sessionStorage.getItem(userKey);
  if (!accounts[email] || (action === "login" && body.password !== "sincro-demo")) {
    return reply(401, { code: action === "login" ? "INVALID_CREDENTIALS" : "NO_SESSION" });
  }
  if (action === "login") sessionStorage.setItem(userKey, email);
  return reply(200, { user: { ...accounts[email], email } });
}

// Aplica as rotas de turmas sobre os dados do navegador.
function classes(user, method, [classId, section, activityId, action], body = {}) {
  const data = readData();
  const teacher = user.role === "professor";
  const save = (next, status, result) => {
    localStorage.setItem(dataKey, JSON.stringify(next));
    return reply(status, result);
  };

  if (!classId) {
    if (method === "GET") return reply(200, visibleTo(data, user));
    if (!teacher) return reply(403, { code: "FORBIDDEN" });
    const name = text(body.name, 120);
    if (!name) return reply(400, { code: "INVALID_INPUT" });
    const id = crypto.randomUUID();
    const group = { id, name, code: classCode(), members: [] };
    return save({ ...data, classes: [...data.classes, group] }, 201, { class: { ...group, memberNames: {} } });
  }

  if (classId === "join" && method === "POST") {
    if (teacher) return reply(403, { code: "FORBIDDEN" });
    const code = typeof body.code === "string" ? body.code.replace(/[\s-]/g, "").toUpperCase() : "";
    const found = data.classes.find((group) => group.code === code);
    if (!found) return reply(404, { code: "INVALID_CODE" });
    const summary = { class: { id: found.id, name: found.name, teacherName } };
    if (found.members.includes(user.email)) return reply(409, summary);
    const next = data.classes.map((group) => group.id === found.id ? { ...group, members: [...group.members, user.email] } : group);
    return save({ ...data, classes: next }, 201, summary);
  }

  const visible = visibleTo(data, user);
  const group = visible.classes.find((item) => item.id === classId);
  if (!group || (section && !["activities", "members"].includes(section))) return reply(404, { code: "NOT_FOUND" });

  if (!section && (method === "PATCH" || method === "DELETE")) {
    if (!teacher) return reply(403, { code: "FORBIDDEN" });
    if (method === "DELETE") {
      return save({
        classes: data.classes.filter((item) => item.id !== classId),
        activities: data.activities.filter((item) => item.classId !== classId),
      }, 204);
    }
    const name = text(body.name, 120);
    if (!name) return reply(400, { code: "INVALID_INPUT" });
    const next = data.classes.map((item) => item.id === classId ? { ...item, name } : item);
    return save({ ...data, classes: next }, 200, { class: { id: classId, name } });
  }

  if (section === "members") {
    if (method !== "DELETE") return reply(404, { code: "NOT_FOUND" });
    if (!teacher) return reply(403, { code: "FORBIDDEN" });
    const member = decodeURIComponent(activityId ?? "").toLowerCase();
    if (!group.members.includes(member)) return reply(404, { code: "NOT_FOUND" });
    const next = data.classes.map((item) => item.id === classId ? { ...item, members: item.members.filter((entry) => entry !== member) } : item);
    return save({ ...data, classes: next }, 204);
  }

  if (!activityId && method === "POST") {
    if (!teacher) return reply(403, { code: "FORBIDDEN" });
    const existing = data.activities.find((item) => item.id === body.id);
    if (existing) return reply(201, { activity: existing });
    const title = text(body.title, 120);
    const instructions = text(body.instructions, 5000);
    if (!title || !instructions || !body.date || !body.time) return reply(400, { code: "INVALID_INPUT" });
    const deadline = new Date(`${body.date}T${body.time}:00-03:00`).toISOString();
    const activity = { id: body.id, classId, title, instructions, deadline, deliveries: {} };
    return save({ ...data, activities: [...data.activities, activity] }, 201, { activity });
  }

  const activity = visible.activities.find((item) => item.id === activityId && item.classId === classId);
  if (!activity) return reply(404, { code: "NOT_FOUND" });
  if (!action && method === "GET") return reply(200, { class: group, activity });
  if (!action && (method === "PATCH" || method === "DELETE")) {
    if (!teacher) return reply(403, { code: "FORBIDDEN" });
    if (method === "DELETE") return save({ ...data, activities: data.activities.filter((item) => item.id !== activityId) }, 204);
    const title = text(body.title, 120);
    const instructions = text(body.instructions, 5000);
    if (!title || !instructions || !body.date || !body.time) return reply(400, { code: "INVALID_INPUT" });
    const changes = { title, instructions, deadline: new Date(`${body.date}T${body.time}:00-03:00`).toISOString() };
    const next = data.activities.map((item) => item.id === activityId ? { ...item, ...changes } : item);
    return save({ ...data, activities: next }, 200, { activity: { id: activityId, classId, ...changes } });
  }
  if (action !== "delivery" || method !== "POST") return reply(404, { code: "NOT_FOUND" });
  if (teacher) return reply(403, { code: "FORBIDDEN" });
  const delivered = activity.deliveries[user.email];
  if (delivered) return reply(200, { delivery: delivered });
  const deliveryBody = text(body.body, 10000);
  if (!deliveryBody) return reply(400, { code: "INVALID_INPUT" });
  const delivery = { body: deliveryBody, createdAt: new Date().toISOString() };
  const next = data.activities.map((item) => item.id === activityId
    ? { ...item, deliveries: { ...item.deliveries, [user.email]: delivery } }
    : item);
  return save({ ...data, activities: next }, 200, { delivery });
}

// Recebe o caminho depois de /api e devolve o mesmo formato da resposta HTTP.
export function demoRequest(path, method, body) {
  const [scope, ...rest] = path.split("?")[0].split("/").filter(Boolean);
  if (scope === "auth") return auth(rest[0], body);
  const email = sessionStorage.getItem(userKey);
  if (!accounts[email]) return reply(401, { code: "NO_SESSION" });
  try {
    return classes({ ...accounts[email], email }, method, rest, body);
  } catch {
    return reply(500, { code: "UNAVAILABLE" });
  }
}
