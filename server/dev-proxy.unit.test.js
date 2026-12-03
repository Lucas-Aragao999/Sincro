// Verifica que o login pelo proxy do Vite passa pela checagem de origem.
import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { createApp } from "./app.js";

test("o proxy de desenvolvimento preserva o Host usado na checagem de origem", async (context) => {
  const api = createApp({ query: async () => ({ rows: [] }) }, { log: () => {} }).listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => api.close(resolve)));
  await once(api, "listening");
  process.env.SINCRO_API_TARGET = `http://127.0.0.1:${api.address().port}`;
  const vite = await createServer({
    root: fileURLToPath(new URL("../", import.meta.url)),
    logLevel: "silent",
    server: { host: "127.0.0.1", port: 5917 },
  });
  context.after(() => vite.close());
  await vite.listen();
  const origin = `http://127.0.0.1:${vite.httpServer.address().port}`;
  const response = await fetch(origin + "/api/auth/login", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify({ email: "aluno@sincro.test", password: "errada" }),
  });
  assert.equal(response.status, 401);
});
