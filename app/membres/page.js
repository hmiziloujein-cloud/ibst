import Link from 'next/link';
import Icon from '../components/Icon';
import PageHeading from '../components/PageHeading';
import TaskBoard from '../components/TaskBoard';
import { commissions, isCommission } from '@/lib/commissions';
import { counts, getProfile, listTasks } from '@/lib/data';
import { formatDay } from '@/lib/format';
import { requireMember } from '@/lib/session';

export default async function Dashboard() {
  const me = await requireMember();
  if (me.role === 'admin') return <AdminDashboard me={me} />;

  const profile = await getProfile(me.id);
  const keys = profile.commissions.filter(isCommission);
  const tasks = await listTasks(keys);
  return <>
    <PageHeading eyebrow="Espace membres" title={`Bonjour ${me.name}`} />
    <div className="stat-grid">
      <div className="panel stat"><span>Mon poste</span><strong className="stat-text">{profile.post || 'Membre'}</strong></div>
      <div className="panel stat"><span>Statut</span><strong className="stat-text">
        <span className={profile.is_active ? 'badge ok' : 'badge late'}>{profile.is_active ? 'Actif' : 'Non actif'}</span></strong></div>
    </div>
    <div className="member-grid">
      {[['action', 'Mes actions', 'star'], ['formation', 'Mes formations', 'users']].map(([kind, title, icon]) => {
        const own = profile.entries.filter(e => e.kind === kind);
        return <section className="panel" key={kind}>
          <h2 className="with-icon"><Icon name={icon} />{title}</h2>
          {own.length === 0 && <p className="muted">Rien pour le moment.</p>}
          {own.map(e => <div className="publication" key={e.id}><h3>{e.title}</h3>{e.day && <p>{formatDay(e.day)}</p>}</div>)}
        </section>;
      })}
    </div>
    <h2 className="with-icon board-heading"><Icon name="tasks" />Mes tâches</h2>
    {keys.length ? <TaskBoard keys={keys} tasks={tasks} />
      : <p className="panel">Vous n’avez pas encore de commission. Un administrateur vous en attribuera une.</p>}
  </>;
}

async function AdminDashboard({ me }) {
  const total = await counts();
  const keys = Object.keys(commissions);
  const tasks = await listTasks(keys);
  const tiles = [['/membres/evenements', 'calendar', total.events, 'événements'], ['/membres/actions', 'star', total.actions, 'actions'],
    ['/membres/messages', 'mail', total.messages, 'messages non lus'], ['/membres/equipe?filtre=pending', 'users', total.pending, 'demandes à valider']];
  return <>
    <PageHeading eyebrow="Administration" title={`Bonjour ${me.name}`} />
    <div className="stat-grid">{tiles.map(([href, icon, value, label]) =>
      <Link className="panel stat" href={href} key={href}><Icon name={icon} /><strong>{value}</strong><span>{label}</span></Link>)}
    </div>
    <div className="section-heading board-heading"><h2 className="with-icon"><Icon name="tasks" />Tâches</h2><Link href="/membres/taches">Gérer les tâches</Link></div>
    <TaskBoard keys={keys} tasks={tasks} />
  </>;
}
