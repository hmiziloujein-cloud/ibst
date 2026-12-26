'use client';

import { useFormStatus } from 'react-dom';
import Icon from './Icon';
import Spinner from './Spinner';

/**
 * Bouton d'une action directe ; `confirm` demande une validation avant envoi.
 * Avec `icon`, seul le pictogramme s'affiche et `label` le nomme (infobulle et lecteurs d'écran).
 */
export default function SubmitButton({ children, confirm, className = 'btn', icon, label }) {
  const { pending } = useFormStatus();
  return (
    <button className={icon ? `icon-btn${icon === 'trash' ? ' danger' : ''}` : className} type="submit"
      disabled={pending} aria-busy={pending} aria-label={label} title={label}
      onClick={event => { if (confirm && !window.confirm(confirm)) event.preventDefault(); }}>
      {pending ? <Spinner /> : icon && <Icon name={icon} />}{children}
    </button>
  );
}
