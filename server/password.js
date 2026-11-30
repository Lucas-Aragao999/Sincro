// Implementa o armazenamento de senhas e identificadores de sessão.
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);

// Deriva a senha com um salt aleatório exclusivo por conta.
export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt, 64);
  return `${salt}:${key.toString("hex")}`;
}

// Compara a chave derivada em tempo constante após validar o formato armazenado.
export async function verifyPassword(password, hash) {
  if (!/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(hash)) return false;
  const [salt, key] = hash.split(":");
  const expected = Buffer.from(key, "hex");
  const actual = await derive(password, salt, expected.length);
  return timingSafeEqual(actual, expected);
}

// Evita guardar no banco o token que autentica o navegador.
export function sessionDigest(token) {
  return createHash("sha256").update(token).digest("hex");
}
