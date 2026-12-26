import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

function key() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error('AUTH_SECRET manquant ou trop court');
  return new TextEncoder().encode(s);
}
export async function createSession(member) {
  const token = await new SignJWT({ id: member.id, name: member.name })
    .setProtectedHeader({ alg: 'HS256' }).setExpirationTime('7d').sign(key());
  (await cookies()).set('session', token, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 604800,
  });
}
export async function getSession() {
  const token = (await cookies()).get('session')?.value;
  if (!token) return null;
  try { return (await jwtVerify(token, key())).payload; } catch { return null; }
}
