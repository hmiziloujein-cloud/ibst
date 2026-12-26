import Link from 'next/link';
import Icon from './Icon';
import SubmitButton from './SubmitButton';
import { commissions } from '@/lib/commissions';
import { formatDay, today } from '@/lib/format';
import { deleteTask, toggleTask } from '@/lib/server/club';

/** Une colonne par commission ; les commandes de gestion sont réservées à l'administration. */
export default function TaskBoard({ keys, tasks, manage = false }) {
  const now = today();
  return <div className="board">{keys.map((key, i) => {
    const own = tasks.filter(t => t.commission === key);
    return <section className="column" key={key} aria-labelledby={`col-${key}`}>
      <h3 id={`col-${key}`} className={`column-title tone-${i % 4}`}>{commissions[key]}</h3>
      {own.length === 0 && <p className="muted">Aucune tâche pour le moment.</p>}
      <ul>{own.map(t => <li className={t.done ? 'task done' : 'task'} key={t.id}>
        <p className="task-title">{t.title}</p>
        <p className="muted">Avant le <time dateTime={t.deadline}>{formatDay(t.deadline)}</time></p>
        {t.done ? <span className="badge ok">Terminée</span>
          : t.deadline < now && <span className="badge late">En retard</span>}
        {manage && <div className="publication-actions">
          <form action={toggleTask.bind(null, t.id)}><SubmitButton icon={t.done ? 'undo' : 'check'} label={`${t.done ? 'Rouvrir' : 'Terminer'} « ${t.title} »`} /></form>
          <Link className="icon-btn" href={`/membres/taches?modifier=${t.id}`} aria-label={`Modifier « ${t.title} »`} title="Modifier"><Icon name="edit" /></Link>
          <form action={deleteTask.bind(null, t.id)}><SubmitButton icon="trash" label={`Supprimer « ${t.title} »`} confirm={`Supprimer « ${t.title} » ?`} /></form>
        </div>}
      </li>)}</ul>
    </section>;
  })}</div>;
}
