import { actions } from '@/lib/actions';
import Image from 'next/image';

export default function ActionList() {
  return <div className="action-grid">{actions.map((a, index) =>
    <article className="action-card" key={a.title}>
      <div className={'action-art photo-art tone-' + index % 4}>
        <Image src={'/images/' + a.image} alt={'Visuel de ' + a.title} fill sizes="(max-width: 480px) 90vw, (max-width: 1000px) 45vw, 25vw" />
      </div>
      <div className="action-content">
        <p className="location"><span aria-hidden="true">●</span> {a.place}</p>
        <h3>{a.title}</h3>
        {a.figure && <p className="impact"><strong>{a.figure}</strong> {a.unit}</p>}
        {a.text && <p className="action-description">{a.text}</p>}
        <a className="text-link" href={a.url} target="_blank" rel="noreferrer">Voir sur Instagram <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  )}</div>;
}
