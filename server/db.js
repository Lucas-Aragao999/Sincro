// Compartilha o pool e exige configuração explícita para evitar uso do banco errado.
import pg from "pg";
import { errorSummary } from "./error-summary.js";

if (!process.env.DATABASE_URL) throw new Error("Configure DATABASE_URL.");
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  enableChannelBinding: true,
});
// Sem este tratamento, a queda de uma conexão ociosa encerra o processo.
pool.on("error", (error) => console.error(JSON.stringify({ event: "db_idle_error", error: errorSummary(error) })));
