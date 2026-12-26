import ActionList from '../components/ActionList';
import PageHeading from '../components/PageHeading';
import { listActions } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Nos actions' };

export default async function Actions() {
  const actions = await listActions();
  return <>
    <PageHeading eyebrow="Sur le terrain" title="Nos actions">Les initiatives solidaires menées par le club.</PageHeading>
    {actions.length === 0 ? <p className="notice">Aucune action publiée pour le moment.</p> : <ActionList actions={actions} level="h2"/>}
  </>;
}
