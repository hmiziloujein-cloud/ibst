import { db } from './db';

export async function listEvents() {
  return db()`select id, title, place, description, day::text as day from events order by day desc, id desc`;
}

export async function saveEvent({ title, day, place, description }, id) {
  if (id) {
    await db()`update events set title = ${title}, day = ${day}, place = ${place}, description = ${description} where id = ${id}`;
  } else {
    await db()`insert into events (title, day, place, description) values (${title}, ${day}, ${place}, ${description})`;
  }
}

export async function removeEvent(id) {
  await db()`delete from events where id = ${id}`;
}
