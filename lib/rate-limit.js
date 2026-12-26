import 'server-only';
import { headers } from 'next/headers';
import { sql } from './db';

/** true tant que l'adresse IP reste sous la limite pour cette opération. */
export async function allow(scope, max, minutes) {
  const h = await headers();
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const [row] = await sql`
    insert into rate_limits (key, hits, reset_at)
    values (${`${scope}:${ip}`}, 1, now() + make_interval(mins => ${minutes}))
    on conflict (key) do update set
      hits = case when rate_limits.reset_at < now() then 1 else rate_limits.hits + 1 end,
      reset_at = case when rate_limits.reset_at < now() then excluded.reset_at else rate_limits.reset_at end
    returning hits`;
  return row.hits <= max;
}
