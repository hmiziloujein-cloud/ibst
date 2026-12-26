import Link from 'next/link';
import { notFound } from 'next/navigation';
import ActionForm from '../../../components/ActionForm';
import PageHeading from '../../../components/PageHeading';
import SubmitButton from '../../../components/SubmitButton';
import { commissions } from '@/lib/commissions';
import { getProfile } from '@/lib/data';
import { formatDay } from '@/lib/format';
import { approveMember, removeMember, resetPassword, setRole } from '@/lib/server/admin';
import { addEntry, removeEntry, saveProfile } from '@/lib/server/club';
import { requireAdmin } from '@/lib/session';

export default async function MemberProfile({ params }) {
  const me = await requireAdmin();
  const m = await getProfile((await params).id);
  if (!m) notFound();
  return <>
    <Link href="/membres/equipe">← Tous les membres</Link>
    <PageHeading eyebrow="Fiche membre" title={m.name}>{m.email}</PageHeading>
    <div className="member-grid">
      <div className="stack">
        <ActionForm action={saveProfile} submit="Enregistrer la fiche" className="card panel" key={m.id} reset={false}>
          <h2>Poste et commissions</h2>
          <input type="hidden" name="id" value={m.id} />
          <label>Poste<input name="post" maxLength={100} defaultValue={m.post} placeholder="Ex. Secrétaire" /></label>
          <label>Statut<select name="active" defaultValue={m.is_active ? '1' : '0'}><option value="1">Actif</option><option value="0">Non actif</option></select></label>
          <fieldset><legend>Commissions</legend>
            {Object.entries(commissions).map(([key, label]) => <label className="check" key={key}>
              <input type="checkbox" name="commissions" value={key} defaultChecked={m.commissions.includes(key)} />{label}</label>)}
          </fieldset>
        </ActionForm>
        <section className="panel">
          <h2>Compte</h2>
          <p>{m.status === 'pending' ? 'Demande en attente' : m.role === 'admin' ? 'Administrateur' : 'Membre'}</p>
          {m.id === me.id ? <p className="muted">Vous ne pouvez pas modifier vos propres droits.</p> : <>
            <div className="publication-actions">
              {m.status === 'pending'
                ? <form action={approveMember.bind(null, m.id)}><SubmitButton>Valider</SubmitButton></form>
                : <form action={setRole.bind(null, m.id, m.role === 'admin' ? 'member' : 'admin')}>
                    <SubmitButton confirm={`Changer le rôle de ${m.name} ?`}>{m.role === 'admin' ? 'Retirer les droits admin' : 'Nommer admin'}</SubmitButton>
                  </form>}
              <form action={removeMember.bind(null, m.id)}>
                <SubmitButton className="btn danger-btn" confirm={`Supprimer le compte de ${m.name} ?`}>{m.status === 'pending' ? 'Refuser' : 'Supprimer le compte'}</SubmitButton>
              </form>
            </div>
            {m.status === 'active' && <details>
              <summary>Réinitialiser le mot de passe</summary>
              <ActionForm action={resetPassword} submit="Remplacer" className="stack">
                <input type="hidden" name="id" value={m.id} />
                <label>Mot de passe temporaire<input name="password" minLength={8} maxLength={72} autoComplete="off" required /></label>
              </ActionForm>
            </details>}
          </>}
        </section>
      </div>
      <div className="stack">
        {[['action', 'Actions'], ['formation', 'Formations']].map(([kind, title]) => <section className="panel" key={kind}>
          <h2>{title}</h2>
          {m.entries.filter(e => e.kind === kind).map(e => <div className="publication" key={e.id}>
            <h3>{e.title}</h3>{e.day && <p>{formatDay(e.day)}</p>}
            <form action={removeEntry.bind(null, e.id)} className="publication-actions">
              <SubmitButton icon="trash" label={`Retirer « ${e.title} »`} confirm={`Retirer « ${e.title} » ?`} />
            </form>
          </div>)}
          <ActionForm action={addEntry} submit="Ajouter" className="stack">
            <input type="hidden" name="id" value={m.id} /><input type="hidden" name="kind" value={kind} />
            <label>Titre<input name="title" maxLength={160} required /></label>
            <label>Date (facultative)<input name="day" type="date" /></label>
          </ActionForm>
        </section>)}
      </div>
    </div>
  </>;
}
