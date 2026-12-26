import Link from 'next/link';
import { redirect } from 'next/navigation';
import LoginForm from './LoginForm';
import { getMember } from '@/lib/session';

export const metadata = { title: 'Connexion', robots: { index: false } };

export default async function Login() {
  if (await getMember()) redirect('/membres');
  return <div className="auth-wrap"><LoginForm>
    <p>Pas encore de compte ? <Link href="/signup">S’inscrire</Link></p>
    <p>Mot de passe oublié ? <Link href="/contact">Demandez à un responsable</Link>.</p>
  </LoginForm></div>;
}
