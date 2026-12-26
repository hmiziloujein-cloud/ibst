import Link from 'next/link';
import { notFound } from 'next/navigation';
import ActionForm from '../../components/ActionForm';
import EventPhoto from '../../components/EventPhoto';
import Honeypot from '../../components/Honeypot';
import PageHeading from '../../components/PageHeading';
import { getEvent, getSettings } from '@/lib/data';
import { register } from '@/lib/server/public';
import { formatDay, today } from '@/lib/format';

export async function generateMetadata({ params }) {
  const event = await getEvent((await params).id);
  return event ? { title: event.title, description: event.description.slice(0, 160) } : {};
}

export default async function Event({ params }) {
  const event = await getEvent((await params).id);
  if (!event) notFound();
  const open = event.day >= today();
  const { contact_email } = await getSettings();
  return <div className="interior">
    <PageHeading eyebrow={formatDay(event.day)} title={event.title}>{event.place}</PageHeading>
    <div className="member-grid">
      <article className="panel">
        <EventPhoto event={event} className="event-poster" />
        <p className="pre">{event.description}</p>
        <p>Une question ? <a href={`mailto:${contact_email}`}>{contact_email}</a></p>
        <p className="row">
          <a className="text-link" href={`/events/${event.id}/calendrier`}>Ajouter à mon agenda ↓</a>
          <Link className="text-link" href="/events">← Tous les événements</Link>
        </p>
      </article>
      {open ? <ActionForm action={register} submit="Je participe" className="card panel">
        <h2>Participer</h2>
        <input type="hidden" name="event" value={event.id} />
        <label>Nom<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <Honeypot />
      </ActionForm> : <p className="notice">Cet événement est passé.</p>}
    </div>
  </div>;
}
