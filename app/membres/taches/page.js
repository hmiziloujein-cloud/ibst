import Link from 'next/link';
import ActionForm from '../../components/ActionForm';
import PageHeading from '../../components/PageHeading';
import TaskBoard from '../../components/TaskBoard';
import { commissions } from '@/lib/commissions';
import { listTasks } from '@/lib/data';
import { saveTask } from '@/lib/server/club';
import { requireAdmin } from '@/lib/session';

export default async function Tasks({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const keys = Object.keys(commissions);
  const tasks = await listTasks(keys);
  const editing = tasks.find(t => String(t.id) === params.modifier);
  return <>
    <PageHeading eyebrow="Administration" title="Tâches">Chaque membre voit les tâches de ses commissions.</PageHeading>
    {params.ok && !editing && <p className="notice" role="status">Modification enregistrée.</p>}
    <ActionForm action={saveTask} submit={editing ? 'Enregistrer' : 'Ajouter la tâche'} className="card panel" key={editing?.id ?? 'new'}>
      <h2>{editing ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>
      {editing && <input type="hidden" name="id" value={editing.id} />}
      <label>Commission<select name="commission" defaultValue={editing?.commission ?? keys[0]}>
        {keys.map(key => <option key={key} value={key}>{commissions[key]}</option>)}</select></label>
      <label>Tâche<input name="title" maxLength={200} defaultValue={editing?.title} required /></label>
      <label>Date limite<input name="deadline" type="date" defaultValue={editing?.deadline} required /></label>
      {editing && <Link href="/membres/taches">Annuler la modification</Link>}
    </ActionForm>
    <TaskBoard keys={keys} tasks={tasks} manage />
  </>;
}
