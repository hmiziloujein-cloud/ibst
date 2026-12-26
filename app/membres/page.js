import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { addEvent } from '@/lib/server-actions';
import DeleteEventForm from '../DeleteEventForm';
import { listEvents } from '@/lib/events';
import SubmitButton from '../SubmitButton';

export const dynamic = 'force-dynamic';

export default async function Members({ searchParams }) {
  const me = await getSession();
  if (!me) redirect('/login');
  const params = await searchParams;
  let events = [], unavailable = false;
  try { events = await listEvents(); } catch { unavailable = true; }
  const editing = events.find(e => String(e.id) === params.modifier);
  return (
    <div className="interior">
      <div className="page-heading">
        <span className="eyebrow">Espace membres</span>
        <h1>Bonjour {me.name}</h1>
        <p>Préparez les prochains rendez-vous du club et gérez les publications.</p>
      </div>
      {params.succes && <p className="notice" role="status">Modification enregistrée.</p>}
      {params.erreur && <p className="notice" role="alert">{params.erreur === 'indisponible' ? 'Enregistrement momentanément indisponible.' : 'Vérifiez les champs et la date.'}</p>}
      {unavailable ? <p className="notice" role="status">La base de données est momentanément indisponible.</p> :
      <div className="member-grid">
        <form action={addEvent} className="card panel" key={editing?.id ?? 'new'}>
          <h2>{editing ? 'Modifier l’événement' : 'Nouvel événement'}</h2>
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <label>Titre<input name="title" maxLength={160} defaultValue={editing?.title ?? ''} required /></label>
          <label>Date<input name="day" type="date" defaultValue={editing?.day ?? ''} required /></label>
          <label>Lieu<input name="place" maxLength={160} defaultValue={editing?.place ?? ''} required /></label>
          <label>Description<textarea name="description" rows={5} maxLength={5000} defaultValue={editing?.description ?? ''} required /></label>
          <SubmitButton>{editing ? 'Enregistrer' : 'Publier l’événement'}</SubmitButton>
          {editing && <Link href="/membres">Annuler la modification</Link>}
        </form>
        <section className="panel">
          <h2>Publications</h2>
          {events.length === 0 && <p>Aucune publication pour le moment.</p>}
          {events.map(e => <div className="publication" key={e.id}>
            <div><h3>{e.title}</h3><p>{e.day} · {e.place}</p></div>
            <div className="publication-actions">
              <Link href={'/membres?modifier=' + e.id}>Modifier</Link>
              <DeleteEventForm id={e.id} title={e.title} />
            </div>
          </div>)}
        </section>
      </div>}
    </div>
  );
}
