// Correlaciona respostas e logs HTTP com identificadores gerados no servidor.
import { randomUUID } from "node:crypto";
import { performance } from "node:perf_hooks";

// Registra somente metadados operacionais após a resposta ser enviada.
export function requestLog(log = (entry) => console.log(JSON.stringify(entry))) {
  return (request, response, next) => {
    const requestId = randomUUID();
    const started = performance.now();
    response.set("X-Request-Id", requestId);
    response.once("finish", () => log({
      requestId,
      method: request.method,
      status: response.statusCode,
      durationMs: Math.round(performance.now() - started),
      ...(response.locals?.error && { error: response.locals.error }),
    }));
    next();
  };
}
