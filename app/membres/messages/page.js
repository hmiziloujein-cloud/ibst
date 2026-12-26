import PageHeading from '../../components/PageHeading';
import SubmitButton from '../../components/SubmitButton';
import { listMessages } from '@/lib/data';
import { deleteMessage, markRead } from '@/lib/server/admin';
import { requireAdmin } from '@/lib/session';
import { formatDateTime } from '@/lib/format';

export default async function Messages() {
  await requireAdmin();
  const messages = await listMessages();
  return <>
    <PageHeading eyebrow="Administration" title="Messages" />
    <section className="panel">
      {messages.length === 0 && <p>Aucun message reçu.</p>}
      {messages.map(m => <article className="publication" key={m.id}>
        <h3>{!m.is_read && <span className="badge">Nouveau</span>} {m.subject}</h3>
        <p>{m.name} · <a href={`mailto:${m.email}`}>{m.email}</a> · {formatDateTime(m.created_at)}</p>
        <p className="pre">{m.body}</p>
        <div className="publication-actions">
          {!m.is_read && <form action={markRead.bind(null, m.id)}><SubmitButton className="text-button">Marquer comme lu</SubmitButton></form>}
          <form action={deleteMessage.bind(null, m.id)}><SubmitButton className="text-button" confirm="Supprimer ce message ?">Supprimer</SubmitButton></form>
        </div>
      </article>)}
    </section>
  </>;
}
