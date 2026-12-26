import ActionForm from '../components/ActionForm';
import Honeypot from '../components/Honeypot';
import { sendMessage } from '@/lib/server/public';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/data';

export const metadata = { title: 'Contact' };

export default async function Contact() {
  const { contact_email } = await getSettings();
  return <div className="auth-wrap">
    <ActionForm action={sendMessage} submit="Envoyer" className="card panel">
      <span className="eyebrow">Une question, un partenariat ?</span>
      <h1>Nous contacter</h1>
      <p>Vous pouvez aussi nous écrire à <a href={`mailto:${contact_email}`}>{contact_email}</a> ou sur <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>.</p>
      <label>Nom<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>Sujet<input name="subject" maxLength={160} required /></label>
      <label>Message<textarea name="body" rows={6} maxLength={5000} required /></label>
      <Honeypot />
    </ActionForm>
  </div>;
}
