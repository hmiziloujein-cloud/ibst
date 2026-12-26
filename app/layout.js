import Link from 'next/link';
import { Brand } from './components/Brand';
import Navigation from './components/Navigation';
import { getMember } from '@/lib/session';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/data';
import './globals.css';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', locale: 'fr_FR', siteName: site.name, images: ['/images/equipe.jpg'] },
};
export const viewport = { themeColor: '#183d3b' };

export default async function Layout({ children }) {
  const me = await getMember();
  const { contact_email } = await getSettings();
  return <html lang="fr" data-scroll-behavior="smooth"><body>
    <a className="skip-link" href="#main">Aller au contenu</a>
    <header className="site-header"><div className="header-inner">
      <Brand/><Navigation signedIn={Boolean(me)}/>
    </div></header>
    <main id="main">{children}</main>
    <footer className="site-footer"><div className="footer-inner">
      <div><Brand/><p>Une communauté engagée à Tunis.</p></div>
      <nav className="footer-links" aria-label="Liens de pied de page">
        <Link href="/contact">Contact</Link>
        <a href={`mailto:${contact_email}`}>{contact_email}</a>
        <Link href="/confidentialite">Confidentialité</Link>
        <a href={site.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
        <a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
      </nav>
    </div></footer>
  </body></html>;
}
