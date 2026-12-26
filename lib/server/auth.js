'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { isLocalDb, sql } from '../db';
import { createSession, destroySession, requireMember } from '../session';
import { allow } from '../rate-limit';
import { field, isEmail, isPassword } from '../validate';

const TOO_MANY = 'Trop de tentatives. Réessayez dans quelques minutes.';
// Comparaison factice : la réponse prend le même temps, que le compte existe ou non.
const DUMMY_HASH = bcrypt.hashSync('aucun-compte', 12);

export async function signup(_, form) {
  const name = field(form, 'name'), email = field(form, 'email').toLowerCase();
  const password = String(form.get('password') ?? '');
  if (!name || name.length > 100 || !isEmail(email)) return { error: 'Indiquez votre nom et un email valide.' };
  if (!isPassword(password)) return { error: 'Le mot de passe doit contenir de 8 à 72 caractères.' };
  if (!(await allow('signup', 5, 60))) return { error: TOO_MANY };

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  let admin = Boolean(adminEmail) && email === adminEmail;
  if (!adminEmail && isLocalDb()) admin = (await sql`select 1 from members where role = 'admin'`).length === 0;

  const hash = await bcrypt.hash(password, 12);
  const [member] = await sql`insert into members (name, email, password_hash, role, status)
    values (${name}, ${email}, ${hash}, ${admin ? 'admin' : 'member'}, ${admin ? 'active' : 'pending'})
    on conflict (email) do nothing returning id, session_version`;
  if (!member) return { error: 'Cet email a déjà un compte.' };
  if (!admin) return { success: 'Demande envoyée. Un responsable du club doit valider votre compte avant la connexion.' };
  await createSession(member);
  redirect('/membres');
}

export async function login(_, form) {
  const email = field(form, 'email').toLowerCase();
  if (!(await allow('login', 10, 15))) return { error: TOO_MANY };
  const [member] = await sql`select * from members where email = ${email}`;
  const ok = await bcrypt.compare(String(form.get('password') ?? ''), member?.password_hash ?? DUMMY_HASH);
  if (!member || !ok) return { error: 'Email ou mot de passe incorrect.', values: { email } };
  if (member.status !== 'active') return { error: 'Votre compte attend la validation d’un responsable.', values: { email } };
  await createSession(member);
  redirect('/membres');
}

export async function logout() {
  await destroySession();
  redirect('/');
}

export async function updateProfile(_, form) {
  const me = await requireMember();
  const name = field(form, 'name');
  if (!name || name.length > 100) return { error: 'Indiquez votre nom.' };
  await sql`update members set name = ${name} where id = ${me.id}`;
  revalidatePath('/membres', 'layout');
  return { success: 'Profil enregistré.' };
}

export async function changePassword(_, form) {
  const me = await requireMember();
  const password = String(form.get('password') ?? '');
  if (!isPassword(password)) return { error: 'Le nouveau mot de passe doit contenir de 8 à 72 caractères.' };
  if (!(await allow('password', 10, 15))) return { error: TOO_MANY };
  const [{ password_hash }] = await sql`select password_hash from members where id = ${me.id}`;
  if (!(await bcrypt.compare(String(form.get('current') ?? ''), password_hash)))
    return { error: 'Mot de passe actuel incorrect.' };
  const [member] = await sql`update members set password_hash = ${await bcrypt.hash(password, 12)},
    session_version = session_version + 1 where id = ${me.id} returning id, session_version`;
  await createSession(member);
  return { success: 'Mot de passe modifié. Les autres appareils sont déconnectés.' };
}
