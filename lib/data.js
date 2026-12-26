import 'server-only';
import { sql } from './db';
import { isId, likePattern } from './validate';
import { defaultSettings } from './site';

export async function getSettings() {
  const rows = await sql`select key, value from settings`;
  return { ...defaultSettings, ...Object.fromEntries(rows.map(r => [r.key, r.value])) };
}

export const listEvents = () =>
  sql`select id, title, place, description, day::text as day, image_data is not null as uploaded from events order by day desc, id desc`;

export async function getEvent(id) {
  if (!isId(id)) return null;
  const [event] = await sql`select id, title, place, description, day::text as day, image_data is not null as uploaded from events where id = ${id}`;
  return event ?? null;
}

export const listRegistrations = eventId =>
  sql`select id, name, email, created_at from registrations where event_id = ${eventId} order by created_at, id`;

export const listActions = (limit = 100) =>
  sql`select id, title, place, figure, unit, description, url, image, image_data is not null as uploaded
      from actions order by id desc limit ${limit}`;

export const listMessages = () => sql`select * from messages order by created_at desc, id desc limit 200`;

export const PAGE_SIZE = 10;

/** Recherche paginée ; les demandes en attente viennent en premier. */
export async function searchMembers({ q = '', filter = '', page = 1 }) {
  const like = likePattern(q);
  const where = await sql`select count(*)::int as total from members
    where (name ilike ${like} or email ilike ${like} or post ilike ${like})
      and (${filter} = '' or (${filter} = 'pending' and status = 'pending')
        or (${filter} = 'admin' and role = 'admin') or (${filter} = 'inactive' and not is_active)
        or ${filter} = any(commissions))`;
  const total = where[0].total;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pages);
  const members = await sql`select id, name, email, role, status, post, is_active, commissions from members
    where (name ilike ${like} or email ilike ${like} or post ilike ${like})
      and (${filter} = '' or (${filter} = 'pending' and status = 'pending')
        or (${filter} = 'admin' and role = 'admin') or (${filter} = 'inactive' and not is_active)
        or ${filter} = any(commissions))
    order by (status = 'pending') desc, name, id limit ${PAGE_SIZE} offset ${(current - 1) * PAGE_SIZE}`;
  return { members, total, pages, page: current };
}

export async function getProfile(id) {
  if (!isId(id)) return null;
  const [member] = await sql`select id, name, email, role, status, post, is_active, commissions from members where id = ${id}`;
  if (!member) return null;
  member.entries = await sql`select id, kind, title, day::text as day from member_entries
    where member_id = ${id} order by day desc nulls last, id desc`;
  return member;
}

export const listTasks = keys =>
  sql`select id, commission, title, deadline::text as deadline, done from tasks
      where commission = any(${keys}::text[]) order by done, deadline, id`;

export async function counts() {
  const [row] = await sql`select
    (select count(*)::int from events) as events,
    (select count(*)::int from actions) as actions,
    (select count(*)::int from messages where not is_read) as messages,
    (select count(*)::int from members where status = 'pending') as pending`;
  return row;
}
