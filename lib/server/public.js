'use server';

import { sql } from '../db';
import { getEvent } from '../data';
import { allow } from '../rate-limit';
import { field, isEmail } from '../validate';
import { formatDay, today } from '../format';
import { notifyClub } from '../mail';

const TOO_MANY = 'Trop d’envois. Réessayez plus tard.';

export async function sendMessage(_, form) {
  // Champ piège invisible : seuls les robots le remplissent.
  if (field(form, 'website')) return { success: 'Message envoyé.' };
  const [name, email, subject, body] = ['name', 'email', 'subject', 'body'].map(k => field(form, k));
  if (!name || name.length > 100 || !isEmail(email) || !subject || subject.length > 160 || !body || body.length > 5000)
    return { error: 'Remplissez tous les champs avec un email valide.' };
  if (!(await allow('contact', 5, 60))) return { error: TOO_MANY };
  await sql`insert into messages (name, email, subject, body) values (${name}, ${email}, ${subject}, ${body})`;
  notifyClub({ subject: `[Site] ${subject}`, replyTo: email, text: `${name} <${email}>\n\n${body}` });
  return { success: 'Merci, votre message a bien été envoyé.' };
}

export async function register(_, form) {
  if (field(form, 'website')) return { success: 'Inscription enregistrée.' };
  const name = field(form, 'name'), email = field(form, 'email').toLowerCase();
  if (!name || name.length > 100 || !isEmail(email)) return { error: 'Indiquez votre nom et un email valide.' };
  const event = await getEvent(field(form, 'event'));
  if (!event || event.day < today()) return { error: 'Les inscriptions sont closes.' };
  if (!(await allow('register', 20, 60))) return { error: TOO_MANY };
  const [added] = await sql`insert into registrations (event_id, name, email) values (${event.id}, ${name}, ${email})
    on conflict (event_id, email) do nothing returning id`;
  if (added) notifyClub({ subject: `[Site] Inscription : ${event.title}`, replyTo: email,
    text: `${name} <${email}> participe à « ${event.title} » du ${formatDay(event.day)}.` });
  // Même réponse si l'email est déjà inscrit, pour ne pas révéler la liste.
  return { success: 'Votre participation est enregistrée.' };
}
