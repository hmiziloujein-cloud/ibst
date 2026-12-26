import ActionForm from '../../components/ActionForm';
import PageHeading from '../../components/PageHeading';
import { changePassword, updateProfile } from '@/lib/server/auth';
import { requireMember } from '@/lib/session';
import PasswordFields from './PasswordFields';

export default async function Account() {
  const me = await requireMember();
  return <>
    <PageHeading eyebrow="Espace membres" title="Mon compte">{me.email}</PageHeading>
    <div className="member-grid">
      <ActionForm action={updateProfile} submit="Enregistrer" className="card panel" key={me.name}>
        <h2>Profil</h2>
        <label>Nom<input name="name" defaultValue={me.name} maxLength={100} required /></label>
      </ActionForm>
      <ActionForm action={changePassword} submit="Changer le mot de passe" className="card panel">
        <PasswordFields />
      </ActionForm>
    </div>
  </>;
}
