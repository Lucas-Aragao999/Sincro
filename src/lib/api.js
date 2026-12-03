// Centraliza as chamadas à API e troca pela simulação nas hospedagens estáticas.
import { demoRequest, staticDemo } from "./demo.js";

// Envia a requisição pela sessão do navegador e anexa o status HTTP ao corpo.
export async function apiRequest(path, values, signal, method = values ? "POST" : "GET") {
  if (staticDemo) return demoRequest(path, method, values);
  const response = await fetch("/api" + path, {
    method,
    headers: values ? { "Content-Type": "application/json" } : undefined,
    body: values ? JSON.stringify(values) : undefined,
    signal,
  });
  if (response.status === 204) return { status: 204 };
  return { ...await response.json(), status: response.status };
}

// Consulta o catálogo ou envia uma alteração em turmas, atividades e entregas.
export const classRequest = (path = "", values, signal) => apiRequest("/classes" + path, values, signal);

// Altera ou exclui turmas, atividades e matrículas (PATCH ou DELETE).
export const classChange = (method, path, values) => apiRequest("/classes" + path, values, undefined, method);

// Faz login, logout ou a consulta da sessão atual.
export const authRequest = (action, body, signal) =>
  apiRequest("/auth/" + action, body, signal, action === "session" ? "GET" : "POST");
