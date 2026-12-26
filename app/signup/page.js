import Link from 'next/link';
import { redirect } from 'next/navigation';
import ActionForm from '../components/ActionForm';
import { signup } from '@/lib/server/auth';
import { getMember } from '@/lib/session';

export const metadata = { title: 'Rejoindre le club' };

export default async function Signup() {
  if (await getMember()) redirect('/membres');
  return (
    <div className="auth-wrap">
      <ActionForm action={signup} submit="Envoyer ma demande" className="card panel">
        <span className="eyebrow">Espace membres</span>
        <h1>Rejoindre le club</h1>
        <p>Un responsable valide chaque demande avant la première connexion.</p>
        <label>Nom<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label>Mot de passe<input name="password" type="password" minLength={8} maxLength={72} autoComplete="new-password" required /></label>
        <p>Déjà inscrit ? <Link href="/login">Se connecter</Link></p>
      </ActionForm>
    </div>
  );
}
