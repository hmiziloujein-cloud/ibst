import Link from 'next/link';
import Image from 'next/image';
import ActionList from './ActionList';

export default function Home() {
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
        <Image className="team-photo" src="/images/equipe.jpg" alt="Les membres du club réunis à l’extérieur" fill priority sizes="(max-width: 760px) 100vw, 52vw" />
        <div className="art-caption"><span>LA COMMUNAUTÉ · TUNIS</span></div>
      </div>
    </section>
    <section className="home-actions">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="eyebrow-line"/> Sur le terrain</p><h2>Nos actions</h2></div>
        <Link className="text-link" href="/actions">Toutes les actions <span aria-hidden="true">→</span></Link>
      </div>
      <ActionList/>
    </section>
  </>;
}
