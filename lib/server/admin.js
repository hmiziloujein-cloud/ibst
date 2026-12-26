'use server';

import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { sql } from '../db';
import { requireAdmin } from '../session';
import { field, isEmail, isId, isPassword } from '../validate';

const refresh = () => revalidatePath('/membres', 'layout');

/** Un administrateur ne peut ni se retirer ni se rétrograder : il en reste toujours un. */
async function target(id) {
  const me = await requireAdmin();
  return isId(id) && Number(id) !== me.id;
}

export async function approveMember(id) {
  if (await target(id)) await sql`update members set status = 'active' where id = ${id}`;
  refresh();
}

export async function removeMember(id) {
  if (!(await target(id))) return;
  await sql`delete from members where id = ${id}`;
  refresh();
  redirect('/membres/equipe');
}

export async function setRole(id, role) {
  if ((await target(id)) && ['admin', 'member'].includes(role))
    await sql`update members set role = ${role} where id = ${id} and status = 'active'`;
  refresh();
}

export async function resetPassword(_, form) {
  const id = field(form, 'id'), password = String(form.get('password') ?? '');
  if (!(await target(id))) return { error: 'Action impossible sur ce compte.' };
  if (!isPassword(password)) return { error: 'De 8 à 72 caractères.' };
  await sql`update members set password_hash = ${await bcrypt.hash(password, 12)},
    session_version = session_version + 1 where id = ${id}`;
  return { success: 'Mot de passe remplacé. Transmettez-le au membre.' };
}

export async function markRead(id) {
  await requireAdmin();
  if (isId(id)) await sql`update messages set is_read = true where id = ${id}`;
  refresh();
}

export async function deleteMessage(id) {
  await requireAdmin();
  if (isId(id)) await sql`delete from messages where id = ${id}`;
  refresh();
}

export async function saveSettings(_, form) {
  await requireAdmin();
  const email = field(form, 'contact_email').toLowerCase();
  if (!isEmail(email)) return { error: 'Vérifiez l’email.' };
  await sql`insert into settings (key, value) values ('contact_email', ${email})
    on conflict (key) do update set value = excluded.value`;
  revalidatePath('/', 'layout');
  return { success: 'Réglages enregistrés.' };
}
