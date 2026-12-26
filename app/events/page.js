import { listEvents } from '@/lib/events';

export const dynamic = 'force-dynamic';

export default async function Events() {
  let events = [], unavailable = false;
  try { events = await listEvents(); } catch { unavailable = true; }
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter(e => e.day >= today).reverse();
  const past = events.filter(e => e.day < today);
  return (
    <div className="interior">
      <div className="page-heading">
        <span className="eyebrow">Le calendrier du club</span>
        <h1>Nos événements</h1>
        <p>Retrouvez les rendez-vous et les initiatives de notre communauté.</p>
      </div>
      {unavailable && <p className="notice" role="status">Le calendrier est momentanément indisponible. Revenez bientôt.</p>}
      {!unavailable && events.length === 0 && <p className="notice">Aucun événement publié pour le moment.</p>}
      {[['À venir', upcoming], ['Événements passés', past]].map(([label, items]) => items.length > 0 && (
        <section className="event-group" key={label}>
          <h2>{label}</h2>
          <div className="event-grid">
            {items.map(e => <article className="event-tile" key={e.id}>
              <time dateTime={e.day}>{new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(e.day + 'T12:00:00Z'))}</time>
              <h3>{e.title}</h3><p className="event-place">{e.place}</p><p>{e.description}</p>
            </article>)}
          </div>
        </section>
      ))}
    </div>
  );
}
