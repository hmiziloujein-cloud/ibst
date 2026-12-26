'use client';

import { deleteEvent } from '@/lib/server-actions';

export default function DeleteEventForm({ id, title }) {
  return (
    <form action={deleteEvent} onSubmit={event => {
      if (!window.confirm('Supprimer « ' + title + ' » ?')) event.preventDefault();
    }}>
      <input type="hidden" name="id" value={id} />
      <button className="text-button" type="submit">Supprimer</button>
    </form>
  );
}
