import ActionForm from '../../components/ActionForm';
import PageHeading from '../../components/PageHeading';
import { getSettings } from '@/lib/data';
import { saveSettings } from '@/lib/server/admin';
import { requireAdmin } from '@/lib/session';

export default async function Settings() {
  await requireAdmin();
  const settings = await getSettings();
  return <>
    <PageHeading eyebrow="Administration" title="Réglages" />
    <ActionForm action={saveSettings} submit="Enregistrer" className="card panel">
      <label>Email de contact<input name="contact_email" type="email" maxLength={254} defaultValue={settings.contact_email} required /></label>
    </ActionForm>
  </>;
}
