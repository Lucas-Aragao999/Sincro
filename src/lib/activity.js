// Reúne as regras de prazo e data compartilhadas pelas telas.

// Formata datas no horário de São Paulo, independentemente do dispositivo.
export const formatDate = (date) => new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo",
}).format(new Date(date));

// Organiza os prazos por dia (AAAA-MM-DD) sem depender do fuso do dispositivo.
export const calendarDay = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" });

// Deriva o estado a partir da entrega e do prazo, separando a entrega feita após o prazo.
export function deliveryStatus(activity, email) {
  const delivery = activity.deliveries?.[email];
  const due = Date.parse(activity.deadline);
  if (delivery) return Date.parse(delivery.createdAt) > due ? "Entregue com atraso" : "Entregue";
  return due < Date.now() ? "Atrasada" : "Pendente";
}

// Copia o código de ingresso e devolve o retorno exibido ao professor.
export async function copyClassCode(code) {
  try {
    await navigator.clipboard.writeText(code);
    return "Código copiado.";
  } catch {
    return "Selecione o código para copiar manualmente.";
  }
}
