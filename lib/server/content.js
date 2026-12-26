'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sql } from '../db';
import { requireAdmin } from '../session';
import { field, imageType, isDay, isId, isSocialUrl } from '../validate';

/** Photo envoyée par le formulaire : { data, type }, vide si aucune, ou { error }. */
async function readPhoto(form) {
  const file = form.get('photo');
  if (!file || typeof file === 'string' || file.size === 0) return {};
  if (file.size > 2 * 1024 * 1024) return { error: 'L’image dépasse 2 Mo.' };
  const data = Buffer.from(await file.arrayBuffer());
  const type = imageType(data);
  return type ? { data, type } : { error: 'Choisissez une image JPEG, PNG ou WebP.' };
}

export async function saveEvent(_, form) {
  await requireAdmin();
  const [title, day, place, description, id] = ['title', 'day', 'place', 'description', 'id'].map(k => field(form, k));
  if (!title || title.length > 160 || !place || place.length > 160 || !description || description.length > 5000 ||
      !isDay(day) || (id && !isId(id))) return { error: 'Vérifiez les champs et la date.' };
  const { data = null, type = null, error } = await readPhoto(form);
  if (error) return { error };
  if (id) {
    await sql`update events set title = ${title}, day = ${day}, place = ${place}, description = ${description} where id = ${id}`;
    if (data) await sql`update events set image_data = ${data}, image_type = ${type} where id = ${id}`;
  } else {
    await sql`insert into events (title, day, place, description, image_data, image_type)
      values (${title}, ${day}, ${place}, ${description}, ${data}, ${type})`;
  }
  revalidatePath('/', 'layout');
  redirect('/membres/evenements?ok=1');
}

export async function deleteEvent(id) {
  await requireAdmin();
  if (isId(id)) await sql`delete from events where id = ${id}`;
  revalidatePath('/', 'layout');
  redirect('/membres/evenements?ok=1');
}

export async function deleteRegistration(id) {
  await requireAdmin();
  if (isId(id)) await sql`delete from registrations where id = ${id}`;
  revalidatePath('/membres/evenements');
}

export async function saveAction(_, form) {
  await requireAdmin();
  const [title, place, figure, unit, description, url, id] =
    ['title', 'place', 'figure', 'unit', 'description', 'url', 'id'].map(k => field(form, k));
  if (!title || title.length > 160 || !place || place.length > 160 || figure.length > 20 || unit.length > 60 ||
      description.length > 2000 || (id && !isId(id))) return { error: 'Vérifiez le titre, le lieu et la longueur des champs.' };
  if (url && !isSocialUrl(url)) return { error: 'Le lien doit être une adresse https Instagram ou Facebook.' };

  const { data = null, type = null, error } = await readPhoto(form);
  if (error) return { error };

  if (id) {
    await sql`update actions set title = ${title}, place = ${place}, figure = ${figure}, unit = ${unit},
      description = ${description}, url = ${url} where id = ${id}`;
    if (data) await sql`update actions set image_data = ${data}, image_type = ${type}, image = '' where id = ${id}`;
  } else {
    await sql`insert into actions (title, place, figure, unit, description, url, image_data, image_type)
      values (${title}, ${place}, ${figure}, ${unit}, ${description}, ${url}, ${data}, ${type})`;
  }
  revalidatePath('/', 'layout');
  redirect('/membres/actions?ok=1');
}

export async function deleteAction(id) {
  await requireAdmin();
  if (isId(id)) await sql`delete from actions where id = ${id}`;
  revalidatePath('/', 'layout');
  redirect('/membres/actions?ok=1');
}
