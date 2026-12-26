'use client';

import { useFormStatus } from 'react-dom';
import Spinner from './Spinner';

/** Bouton d'une action directe ; `confirm` demande une validation avant envoi. */
export default function SubmitButton({ children, confirm, className = 'btn' }) {
  const { pending } = useFormStatus();
  return (
    <button className={className} type="submit" disabled={pending} aria-busy={pending}
      onClick={event => { if (confirm && !window.confirm(confirm)) event.preventDefault(); }}>
      {pending && <Spinner />}{children}
    </button>
  );
}
