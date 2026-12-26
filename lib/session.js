import 'server-only';
import { randomBytes } from 'node:crypto';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SignJWT, jwtVerify } from 'jose';
import { isLocalDb, sql } from './db';

const COOKIE = 'session';
const WEEK = 60 * 60 * 24 * 7;

function key() {
  let secret = process.env.AUTH_SECRET;
  // En local sans configuration : secret temporaire, les sessions tombent au redémarrage.
  if (!secret && isLocalDb()) secret = globalThis.ibstSecret ??= randomBytes(32).toString('hex');
  if (!secret || secret.length < 32) throw new Error('AUTH_SECRET manquant ou trop court');
  return new TextEncoder().encode(secret);
}

export async function createSession(member) {
  const token = await new SignJWT({ id: member.id, v: member.session_version })
    .setProtectedHeader({ alg: 'HS256' }).setExpirationTime('7d').sign(key());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    // COOKIE_INSECURE=1 seulement pour tester `npm start` en http sur localhost.
    secure: process.env.NODE_ENV === 'production' && process.env.COOKIE_INSECURE !== '1',
    sameSite: 'lax', path: '/', maxAge: WEEK,
  });
}

export const destroySession = async () => (await cookies()).delete(COOKIE);

/** Membre connecté, relu en base : un compte retiré perd l'accès immédiatement. */
export const getMember = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ['HS256'] });
    const [member] = await sql`select id, name, email, role, session_version from members
      where id = ${payload.id} and status = 'active'`;
    return member && member.session_version === payload.v ? member : null;
  } catch {
    return null;
  }
});

export async function requireMember() {
  const member = await getMember();
  if (!member) redirect('/login');
  return member;
}

export async function requireAdmin() {
  const member = await requireMember();
  if (member.role !== 'admin') redirect('/membres');
  return member;
}
