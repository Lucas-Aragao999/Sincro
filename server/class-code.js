// Gera e normaliza códigos de ingresso fáceis de ditar em sala.
import { randomInt } from "node:crypto";

// Exclui 0, O, 1, I e L, que se confundem na leitura em voz alta ou no quadro.
const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generateClassCode() {
  return Array.from({ length: 8 }, () => alphabet[randomInt(alphabet.length)]).join("");
}

// Ignora espaços, hífens e caixa; aceita também os códigos hexadecimais antigos.
export function normalizeClassCode(value) {
  if (typeof value !== "string") return null;
  const code = value.replace(/[\s-]/g, "").toUpperCase();
  return /^(?:[A-HJKMNP-Z2-9]{8}|[A-F0-9]{16})$/.test(code) ? code : null;
}
