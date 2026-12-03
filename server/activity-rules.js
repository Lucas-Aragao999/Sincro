// Centraliza as regras de entrada e estado usadas pela API de atividades.

// Devolve texto normalizado que pode ser persistido no PostgreSQL.
export function requiredText(value, limit) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= limit && !text.includes("\0") ? text : null;
}

// Valida a data civil antes de o PostgreSQL aplicar o fuso de São Paulo.
export function activityDeadline(date, time) {
  if (typeof date !== "string" || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(date) ||
      typeof time !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || !parsed.toISOString().startsWith(date + "T")) return null;
  return `${date}T${time}`;
}

// Usa um mesmo instante de referência para todos os itens da agenda.
export function activityStatus(deadline, deliveredAt, now) {
  const due = new Date(deadline).getTime();
  if (deliveredAt) return new Date(deliveredAt).getTime() > due ? "Entregue com atraso" : "Entregue";
  return due < now ? "Atrasada" : "Pendente";
}
