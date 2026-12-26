import Link from 'next/link';
import { signup } from '@/lib/server-actions';
import SubmitButton from '../SubmitButton';

const errors = { code: 'Code du club incorrect.', champs: 'Remplissez tous les champs (mot de passe de 8 à 72 caractères).', existe: 'Cet email a déjà un compte.', indisponible: 'Inscription momentanément indisponible.' };

export default async function Signup({ searchParams }) {
  const { erreur } = await searchParams;
  return (
    <div className="auth-wrap">
      <form action={signup} className="card panel">
        <span className="eyebrow">Espace membres</span>
        <h1>Créer un compte</h1>
        <p>Inscription réservée aux membres du club.</p>
        {errors[erreur] && <p role="alert" className="notice">{errors[erreur]}</p>}
        <label>Nom<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mot de passe<input name="password" type="password" minLength={8} maxLength={72} autoComplete="new-password" required /></label>
        <label>Code du club<input name="code" required /></label>
        <SubmitButton>Créer mon compte</SubmitButton>
        <p>Déjà inscrit ? <Link href="/login">Se connecter</Link></p>
      </form>
    </div>
  );
}
