'use client';

import ActionForm from '../components/ActionForm';
import { login } from '@/lib/server/auth';

export default function LoginForm({ children }) {
  return (
    <ActionForm action={login} submit="Se connecter" className="card panel">
      <span className="eyebrow">Espace membres</span>
      <h1>Se connecter</h1>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Mot de passe<input name="password" type="password" autoComplete="current-password" required /></label>
      {children}
    </ActionForm>
  );
}
