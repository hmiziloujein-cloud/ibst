import Link from 'next/link';
import Icon from '../../components/Icon';
import ActionForm from '../../components/ActionForm';
import PageHeading from '../../components/PageHeading';
import SubmitButton from '../../components/SubmitButton';
import { listEvents, listRegistrations } from '@/lib/data';
import { deleteEvent, deleteRegistration, saveEvent } from '@/lib/server/content';
import { requireAdmin } from '@/lib/session';
import { formatDay } from '@/lib/format';

export default async function ManageEvents({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const events = await listEvents();
  const editing = events.find(e => String(e.id) === params.modifier);
  const registrations = editing ? await listRegistrations(editing.id) : [];
  return <>
    <PageHeading eyebrow="Administration" title="Événements" />
    {params.ok && !editing && <p className="notice" role="status">Modification enregistrée.</p>}
    <div className="member-grid">
      <ActionForm action={saveEvent} submit={editing ? 'Enregistrer' : 'Publier l’événement'} className="card panel" key={editing?.id ?? `new-${events.length}`}>
        <h2>{editing ? 'Modifier l’événement' : 'Nouvel événement'}</h2>
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <label>Titre<input name="title" maxLength={160} defaultValue={editing?.title} required /></label>
        <label>Date<input name="day" type="date" defaultValue={editing?.day} required /></label>
        <label>Lieu<input name="place" maxLength={160} defaultValue={editing?.place} required /></label>
        <label>Description<textarea name="description" rows={5} maxLength={5000} defaultValue={editing?.description} required /></label>
        <label>Photo (JPEG, PNG ou WebP, 2 Mo max.)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></label>
        {editing && <Link href="/membres/evenements">Annuler la modification</Link>}
      </ActionForm>
      <div className="stack">
        {editing && <section className="panel">
          <h2>Participants ({registrations.length})</h2>
          {registrations.length === 0 && <p>Aucune inscription.</p>}
          {registrations.map(r => <div className="publication" key={r.id}>
            <h3>{r.name}</h3><p><a href={`mailto:${r.email}`}>{r.email}</a></p>
            <form action={deleteRegistration.bind(null, r.id)} className="publication-actions">
              <SubmitButton icon="trash" label={`Retirer ${r.name}`} confirm={`Retirer ${r.name} ?`} />
            </form>
          </div>)}
        </section>}
        <section className="panel">
          <h2>Publications</h2>
          {events.length === 0 && <p>Aucune publication pour le moment.</p>}
          {events.map(e => <div className="publication" key={e.id}>
            <h3>{e.title}</h3><p>{formatDay(e.day)} · {e.place}</p>
            <div className="publication-actions">
              <Link className="icon-btn" href={`/membres/evenements?modifier=${e.id}`} aria-label={`Modifier « ${e.title} »`} title="Modifier"><Icon name="edit" /></Link>
              <form action={deleteEvent.bind(null, e.id)}>
                <SubmitButton icon="trash" label={`Supprimer « ${e.title} »`} confirm={`Supprimer « ${e.title} » ?`} />
              </form>
            </div>
          </div>)}
        </section>
      </div>
    </div>
  </>;
}
