// Compartilha o pool e exige configuração explícita para evitar uso do banco errado.
import pg from "pg";

if (!process.env.DATABASE_URL) throw new Error("Configure DATABASE_URL.");
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  enableChannelBinding: true,
});
