import Link from 'next/link';

export default function NotFound() {
  return <div className="auth-wrap"><div className="card panel">
    <span className="eyebrow">Erreur 404</span><h1>Page introuvable</h1>
    <Link className="button" href="/">Retour à l’accueil</Link>
  </div></div>;
}
