import 'server-only';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

export const isLocalDb = () => !process.env.DATABASE_URL && !process.env.VERCEL;

async function connect() {
  const schema = readFileSync(path.join(process.cwd(), 'schema.sql'), 'utf8');
  // Un seul appel multi-instructions = une transaction ; le verrou évite deux migrations simultanées.
  const migration = `begin; select pg_advisory_xact_lock(727001); ${schema}; commit;`;

  if (isLocalDb()) {
    const { PGlite } = await import('@electric-sql/pglite');
    mkdirSync(path.join(process.cwd(), '.data'), { recursive: true });
    const client = new PGlite(path.join(process.cwd(), '.data', 'db'));
    await client.exec(migration);
    return async (text, params) => (await client.query(text, params)).rows;
  }
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL est requis');
  const { default: pg } = await import('pg');
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
  await pool.query(migration);
  return async (text, params) => (await pool.query(text, params)).rows;
}

/** Requête paramétrée : sql`select * from events where id = ${id}` */
export async function sql(strings, ...params) {
  globalThis.ibstDb ??= connect().catch(error => {
    globalThis.ibstDb = undefined;
    throw error;
  });
  const run = await globalThis.ibstDb;
  return run(strings.reduce((text, part, i) => `${text}$${i}${part}`), params);
}
