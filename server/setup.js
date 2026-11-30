// Aplica as migrações em ordem e popula contas fictícias apenas quando solicitado.
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";
import { hashPassword } from "./password.js";

const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connectionString) throw new Error("Configure DATABASE_URL.");
const pool = new pg.Pool({ connectionString, enableChannelBinding: true });

try {
  if (process.argv.includes("--seed")) {
    if (process.env.NODE_ENV === "production" && process.env.SINCRO_DEMO !== "true") {
      throw new Error("Seed indisponível fora do ambiente de demonstração.");
    }
    for (const [role, name] of [["aluno", "Marina Oliveira"], ["professor", "Rafael Almeida"]]) {
      await pool.query(
        "INSERT INTO users (email, name, role, password_hash) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING",
        [`${role}@sincro.test`, name, role, await hashPassword("sincro-demo")],
      );
    }
  } else {
    const directory = new URL("../db/", import.meta.url);
    const migrations = (await readdir(directory)).filter((name) => /^\d+-.+\.sql$/.test(name)).sort();
    for (const migration of migrations) {
      await pool.query(await readFile(new URL(migration, directory), "utf8"));
    }
  }
} finally {
  await pool.end();
}
