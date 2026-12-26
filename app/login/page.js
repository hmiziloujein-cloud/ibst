import Link from 'next/link';
import { login } from '@/lib/server-actions';
import SubmitButton from '../SubmitButton';

export default async function Login({ searchParams }) {
  const { erreur } = await searchParams;
  return (
    <div className="auth-wrap">
      <form action={login} className="card panel">
        <span className="eyebrow">Espace membres</span>
        <h1>Se connecter</h1>
        <p>Retrouvez votre espace et les publications du club.</p>
        {erreur && <p role="alert" className="notice">{erreur === 'indisponible' ? 'Connexion momentanément indisponible.' : 'Email ou mot de passe incorrect.'}</p>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mot de passe<input name="password" type="password" autoComplete="current-password" required /></label>
        <SubmitButton>Se connecter</SubmitButton>
        <p>Pas encore de compte ? <Link href="/signup">S’inscrire</Link></p>
      </form>
    </div>
  );
}
