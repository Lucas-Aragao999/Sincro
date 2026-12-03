// Aplica as migrações pendentes em ordem e popula contas fictícias apenas quando solicitado.
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";
import { hashPassword } from "./password.js";

const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connectionString) throw new Error("Configure DATABASE_URL.");
const pool = new pg.Pool({ connectionString, enableChannelBinding: true });
// Identifica a trava que impede duas instâncias de migrarem ao mesmo tempo.
const migrationLock = 7_310_045;

// Executa cada arquivo novo numa transação e registra o nome ao concluir.
async function migrate(client, directory) {
  await client.query("SELECT pg_advisory_lock($1)", [migrationLock]);
  try {
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )`);
    const { rows } = await client.query("SELECT name FROM schema_migrations");
    const applied = new Set(rows.map((row) => row.name));
    const files = (await readdir(directory)).filter((name) => /^\d+-.+\.sql$/.test(name)).sort();
    const pending = files.filter((name) => !applied.has(name));
    for (const name of pending) {
      await client.query("BEGIN");
      try {
        await client.query(await readFile(new URL(name, directory), "utf8"));
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK");
        throw new Error(`Falha na migração ${name}.`, { cause: error });
      }
    }
    return pending;
  } finally {
    await client.query("SELECT pg_advisory_unlock($1)", [migrationLock]);
  }
}

const client = await pool.connect();
try {
  if (process.argv.includes("--seed")) {
    if (process.env.NODE_ENV === "production" && process.env.SINCRO_DEMO !== "true") {
      throw new Error("Seed indisponível fora do ambiente de demonstração.");
    }
    for (const [role, name] of [["aluno", "Marina Oliveira"], ["professor", "Rafael Almeida"]]) {
      await client.query(
        "INSERT INTO users (email, name, role, password_hash) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING",
        [`${role}@sincro.test`, name, role, await hashPassword("sincro-demo")],
      );
    }
  } else {
    const applied = await migrate(client, new URL("../db/", import.meta.url));
    console.log(applied.length ? `Migrações aplicadas: ${applied.join(", ")}.` : "Nenhuma migração pendente.");
  }
} finally {
  client.release();
  await pool.end();
}
