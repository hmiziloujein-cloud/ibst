'use client';

export default function ErrorPage({ reset }) {
  return <div className="auth-wrap"><div className="card panel" role="alert">
    <h1>Un problème est survenu</h1>
    <p>Le service est momentanément indisponible.</p>
    <button className="btn" onClick={reset}>Réessayer</button>
  </div></div>;
}
