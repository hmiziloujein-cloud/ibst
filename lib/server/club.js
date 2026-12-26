'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { commissions, isCommission } from '../commissions';
import { sql } from '../db';
import { requireAdmin } from '../session';
import { field, isDay, isId } from '../validate';

const refresh = () => revalidatePath('/membres', 'layout');

export async function saveProfile(_, form) {
  await requireAdmin();
  const id = field(form, 'id'), post = field(form, 'post');
  if (!isId(id) || post.length > 100) return { error: 'Vérifiez le poste (100 caractères maximum).' };
  const joined = Object.keys(commissions).filter(key => form.getAll('commissions').includes(key));
  await sql`update members set post = ${post}, is_active = ${field(form, 'active') === '1'},
    commissions = ${joined}::text[] where id = ${id}`;
  refresh();
  return { success: 'Fiche enregistrée.' };
}

export async function addEntry(_, form) {
  await requireAdmin();
  const id = field(form, 'id'), kind = field(form, 'kind'), title = field(form, 'title'), day = field(form, 'day');
  if (!isId(id) || !['action', 'formation'].includes(kind) || !title || title.length > 160 || (day && !isDay(day)))
    return { error: 'Vérifiez le titre et la date.' };
  await sql`insert into member_entries (member_id, kind, title, day)
    select id, ${kind}, ${title}, ${day || null}::date from members where id = ${id}`;
  refresh();
  return { success: 'Ajouté.' };
}

export async function removeEntry(id) {
  await requireAdmin();
  if (isId(id)) await sql`delete from member_entries where id = ${id}`;
  refresh();
}

export async function saveTask(_, form) {
  await requireAdmin();
  const id = field(form, 'id'), commission = field(form, 'commission');
  const title = field(form, 'title'), deadline = field(form, 'deadline');
  if (!isCommission(commission) || !title || title.length > 200 || !isDay(deadline))
    return { error: 'Choisissez une commission, un titre et une date limite.' };
  if (id) {
    if (!isId(id)) return { error: 'Tâche introuvable.' };
    await sql`update tasks set commission = ${commission}, title = ${title}, deadline = ${deadline} where id = ${id}`;
    refresh();
    redirect('/membres/taches?ok=1');
  }
  await sql`insert into tasks (commission, title, deadline) values (${commission}, ${title}, ${deadline})`;
  refresh();
  return { success: 'Tâche ajoutée.' };
}

export async function toggleTask(id) {
  await requireAdmin();
  if (isId(id)) await sql`update tasks set done = not done where id = ${id}`;
  refresh();
}

export async function deleteTask(id) {
  await requireAdmin();
  if (isId(id)) await sql`delete from tasks where id = ${id}`;
  refresh();
}
