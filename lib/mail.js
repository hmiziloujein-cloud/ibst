import 'server-only';
import { after } from 'next/server';
import { getSettings } from './data';

/** Prévient le club par email, après la réponse. Sans SMTP_USER / SMTP_PASS, rien n’est envoyé. */
export function notifyClub({ subject, text, replyTo }) {
  const { SMTP_USER: user, SMTP_PASS: pass, SMTP_HOST: host = 'smtp.gmail.com' } = process.env;
  if (!user || !pass) return;
  after(async () => {
    try {
      const { default: nodemailer } = await import('nodemailer');
      const { contact_email: to } = await getSettings();
      await nodemailer.createTransport({ host, port: 465, secure: true, auth: { user, pass } })
        .sendMail({ from: user, to, replyTo, subject, text });
    } catch (error) {
      // Le message reste enregistré dans l’espace membres.
      console.error('Envoi de l’email impossible :', error.message);
    }
  });
}
