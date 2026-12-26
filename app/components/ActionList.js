import Image from 'next/image';

export default function ActionList({ actions, level: Title = 'h3' }) {
  return <div className="action-grid">{actions.map((a, index) =>
    <article className="action-card" key={a.id}>
      <div className={'action-art photo-art tone-' + index % 4}>
        {(a.image || a.uploaded) && <Image src={a.uploaded ? `/media/${a.id}` : `/images/${a.image}`} alt={'Visuel de ' + a.title}
          fill unoptimized={a.uploaded} loading={index === 0 ? 'eager' : 'lazy'} sizes="(max-width: 480px) 90vw, (max-width: 1000px) 45vw, 25vw" />}
      </div>
      <div className="action-content">
        <p className="location"><span aria-hidden="true">●</span> {a.place}</p>
        <Title>{a.title}</Title>
        {a.figure && <p className="impact"><strong>{a.figure}</strong> {a.unit}</p>}
        {a.description && <p className="action-description">{a.description}</p>}
        {a.url && <a className="text-link" href={a.url} target="_blank" rel="noreferrer">Voir la publication <span aria-hidden="true">↗</span></a>}
      </div>
    </article>
  )}</div>;
}
