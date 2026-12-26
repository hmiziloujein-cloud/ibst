import Link from 'next/link';
import EventPhoto from '../components/EventPhoto';
import PageHeading from '../components/PageHeading';
import { listEvents } from '@/lib/data';
import { formatDay, today } from '@/lib/format';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Événements' };

export default async function Events() {
  let events = [], unavailable = false;
  try { events = await listEvents(); } catch { unavailable = true; }
  const now = today();
  const groups = [['À venir', events.filter(e => e.day >= now).reverse()], ['Événements passés', events.filter(e => e.day < now)]];
  return (
    <div className="interior">
      <PageHeading eyebrow="Le calendrier du club" title="Nos événements">Retrouvez les rendez-vous et les initiatives de notre communauté.</PageHeading>
      {unavailable && <p className="notice" role="status">Le calendrier est momentanément indisponible. Revenez bientôt.</p>}
      {!unavailable && events.length === 0 && <p className="notice">Aucun événement publié pour le moment.</p>}
      {groups.map(([label, items]) => items.length > 0 && (
        <section className="event-group" key={label}>
          <h2>{label}</h2>
          <div className="event-grid">
            {items.map(e => <article className="event-tile" key={e.id}>
              <EventPhoto event={e} />
              <time dateTime={e.day}>{formatDay(e.day)}</time>
              <h3><Link href={`/events/${e.id}`}>{e.title}</Link></h3>
              <p className="event-place">{e.place}</p>
              <p className="clamp">{e.description}</p>
            </article>)}
          </div>
        </section>
      ))}
    </div>
  );
}
