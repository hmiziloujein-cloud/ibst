'use client';

import { startTransition, useActionState, useEffect, useRef } from 'react';
import Spinner from './Spinner';

/** Formulaire relié à une action serveur, avec messages et saisie conservée en cas d'erreur. */
export default function ActionForm({ action, submit, className, children, reset = true }) {
  const [state, formAction, pending] = useActionState(action, null);
  const ref = useRef(null);
  // reset={false} pour les fiches modifiées : la saisie enregistrée reste affichée.
  useEffect(() => { if (reset && state?.success) ref.current?.reset(); }, [state, reset]);

  return (
    <form ref={ref} className={className} action={formAction} onSubmit={event => {
      // Évite la réinitialisation automatique de React avant de connaître le résultat.
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      startTransition(() => formAction(data));
    }}>
      {children}
      {state?.error && <p className="notice" role="alert">{state.error}</p>}
      {state?.success && <p className="notice" role="status">{state.success}</p>}
      <button className="btn" type="submit" disabled={pending}>{pending ? <><Spinner /> En cours…</> : submit}</button>
    </form>
  );
}
