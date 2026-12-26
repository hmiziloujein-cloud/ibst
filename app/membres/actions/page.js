import Link from 'next/link';
import Icon from '../../components/Icon';
import ActionForm from '../../components/ActionForm';
import PageHeading from '../../components/PageHeading';
import SubmitButton from '../../components/SubmitButton';
import { listActions } from '@/lib/data';
import { deleteAction, saveAction } from '@/lib/server/content';
import { requireAdmin } from '@/lib/session';

export default async function ManageActions({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const actions = await listActions();
  const editing = actions.find(a => String(a.id) === params.modifier);
  return <>
    <PageHeading eyebrow="Administration" title="Actions" />
    {params.ok && !editing && <p className="notice" role="status">Modification enregistrée.</p>}
    <div className="member-grid">
      <ActionForm action={saveAction} submit={editing ? 'Enregistrer' : 'Publier l’action'} className="card panel" key={editing?.id ?? `new-${actions.length}`}>
        <h2>{editing ? 'Modifier l’action' : 'Nouvelle action'}</h2>
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <label>Titre<input name="title" maxLength={160} defaultValue={editing?.title} required /></label>
        <label>Lieu<input name="place" maxLength={160} defaultValue={editing?.place} required /></label>
        <label>Chiffre clé (facultatif)<input name="figure" maxLength={20} defaultValue={editing?.figure} placeholder="900" /></label>
        <label>Unité du chiffre<input name="unit" maxLength={60} defaultValue={editing?.unit} placeholder="familles" /></label>
        <label>Description<textarea name="description" rows={4} maxLength={2000} defaultValue={editing?.description} /></label>
        <label>Lien Instagram ou Facebook<input name="url" type="url" defaultValue={editing?.url} /></label>
        <label>Photo (JPEG, PNG ou WebP, 2 Mo max.)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></label>
        {editing && <Link href="/membres/actions">Annuler la modification</Link>}
      </ActionForm>
      <section className="panel">
        <h2>Publications</h2>
        {actions.map(a => <div className="publication" key={a.id}>
          <h3>{a.title}</h3><p>{a.place}</p>
          <div className="publication-actions">
            <Link className="icon-btn" href={`/membres/actions?modifier=${a.id}`} aria-label={`Modifier « ${a.title} »`} title="Modifier"><Icon name="edit" /></Link>
            <form action={deleteAction.bind(null, a.id)}>
              <SubmitButton icon="trash" label={`Supprimer « ${a.title} »`} confirm={`Supprimer « ${a.title} » ?`} />
            </form>
          </div>
        </div>)}
      </section>
    </div>
  </>;
}
