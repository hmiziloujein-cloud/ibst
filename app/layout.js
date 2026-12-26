import { Brand } from './Brand';
import Navigation from './Navigation';
import { getSession } from '@/lib/session';
import './globals.css';

export const metadata = {
  title: { default: 'Interact Big South Tunis', template: '%s | Interact Big South Tunis' },
  description: 'Découvrez les actions solidaires et les événements du club Interact Big South Tunis.'
};

export default async function Layout({ children }) {
  const me = await getSession();
  return <html lang="fr"><body>
    <a className="skip-link" href="#main">Aller au contenu</a>
    <header className="site-header"><div className="header-inner">
      <Brand/><Navigation signedIn={Boolean(me)}/>
    </div></header>
    <main id="main">{children}</main>
    <footer className="site-footer"><div className="footer-inner">
      <div><Brand/><p>Une communauté engagée à Tunis.</p></div>
      <div className="footer-links"><span>Suivre le club</span>
        <a href="https://www.facebook.com/share/1EkM6W4hL7/">Facebook ↗</a>
        <a href="https://www.instagram.com/interact_big_south_tunis">Instagram ↗</a>
      </div>
    </div></footer>
  </body></html>;
}
