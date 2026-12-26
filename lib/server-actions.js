'use server';

import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from './db';
import { createSession, getSession } from './session';
import { saveEvent, removeEvent } from './events';

const field = (f, k) => String(f.get(k) ?? '').trim();

export async function signup(form) {
  const name = field(form, 'name'), email = field(form, 'email').toLowerCase();
  const password = String(form.get('password') ?? '');
  if (!process.env.CLUB_CODE || field(form, 'code') !== process.env.CLUB_CODE) redirect('/signup?erreur=code');
  if (!name || !email || password.length < 8 || password.length > 72) redirect('/signup?erreur=champs');
  const hash = await bcrypt.hash(password, 12);
  let member;
  try {
    [member] = await db()`insert into members (name, email, password_hash)
      values (${name}, ${email}, ${hash}) on conflict (email) do nothing returning id, name`;
  } catch {
    redirect('/signup?erreur=indisponible');
  }
  if (!member) redirect('/signup?erreur=existe');
  await createSession(member);
  redirect('/membres');
}

export async function login(form) {
  const email = field(form, 'email').toLowerCase();
  let member;
  try {
    [member] = await db()`select * from members where email = ${email}`;
  } catch {
    redirect('/login?erreur=indisponible');
  }
  if (!member || !(await bcrypt.compare(String(form.get('password') ?? ''), member.password_hash)))
    redirect('/login?erreur=1');
  await createSession(member);
  redirect('/membres');
}

export async function logout() {
  (await cookies()).delete('session');
  redirect('/');
}

export async function addEvent(form) {
  if (!(await getSession())) redirect('/login');
  const [title, day, place, description] = ['title', 'day', 'place', 'description'].map(k => field(form, k));
  const id = field(form, 'id');
  if (!title || title.length > 160 || !place || place.length > 160 || !description || description.length > 5000 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(day) || (id && !/^\d+$/.test(id))) redirect('/membres?erreur=champs');
  try {
    await saveEvent({ title, day, place, description }, id);
  } catch {
    redirect('/membres?erreur=indisponible');
  }
  revalidatePath('/events');
  revalidatePath('/membres');
  redirect('/membres?succes=publie');
}

export async function deleteEvent(form) {
  if (!(await getSession())) redirect('/login');
  const id = field(form, 'id');
  if (!/^\d+$/.test(id)) redirect('/membres');
  try {
    await removeEvent(id);
  } catch {
    redirect('/membres?erreur=indisponible');
  }
  revalidatePath('/events');
  revalidatePath('/membres');
  redirect('/membres?succes=supprime');
}
