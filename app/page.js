import Link from 'next/link';
import Image from 'next/image';
import EventPhoto from './components/EventPhoto';
import ActionList from './components/ActionList';
import { listActions, listEvents } from '@/lib/data';
import { formatDay, today } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // L'accueil reste lisible même si la base est indisponible.
  const [actions, events] = await Promise.all([listActions(4).catch(() => []), listEvents().catch(() => [])]);
  const upcoming = events.filter(e => e.day >= today()).reverse().slice(0, 3);

  return <>
    <section className="home-hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line"/> Interact Big South Tunis</p>
        <h1>Agir ensemble,<br/><em>voir plus grand.</em></h1>
        <p className="hero-description">Une association de jeunes engagés à Tunis. Nous imaginons et menons des actions solidaires pour notre communauté.</p>
        <div className="hero-buttons">
          <Link className="button" href="/actions">Découvrir nos actions <span aria-hidden="true">↗</span></Link>
          <Link className="text-link" href="/events">Voir les événements <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="hero-visual">
        <Image className="team-photo" src="/images/equipe.jpg" alt="Les membres du club réunis à l’extérieur" fill preload sizes="(max-width: 760px) 100vw, 52vw" />
        <div className="art-caption"><span>LA COMMUNAUTÉ · TUNIS</span></div>
      </div>
    </section>
    {upcoming.length > 0 && <section className="home-actions">
      <div className="section-heading">
        <h2>Prochains rendez-vous</h2>
        <Link className="text-link" href="/events">Tout le calendrier <span aria-hidden="true">→</span></Link>
      </div>
      <div className="event-grid">{upcoming.map(e => <article className="event-tile" key={e.id}>
        <EventPhoto event={e} />
        <time dateTime={e.day}>{formatDay(e.day)}</time>
        <h3><Link href={`/events/${e.id}`}>{e.title}</Link></h3>
        <p className="event-place">{e.place}</p>
      </article>)}</div>
    </section>}
    {actions.length > 0 && <section className="home-actions">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="eyebrow-line"/> Sur le terrain</p><h2>Nos actions</h2></div>
        <Link className="text-link" href="/actions">Toutes les actions <span aria-hidden="true">→</span></Link>
      </div>
      <ActionList actions={actions}/>
    </section>}
  </>;
}
