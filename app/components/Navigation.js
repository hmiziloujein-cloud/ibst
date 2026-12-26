'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/lib/server/auth';

export default function Navigation({ signedIn }) {
  const path = usePathname();
  const active = href => (href === '/' ? path === '/' : path.startsWith(href)) ? 'page' : undefined;
  const links = [['/', 'Accueil'], ['/le-club', 'Le club'], ['/actions', 'Nos actions'], ['/events', 'Événements'], ['/contact', 'Contact']];
  if (signedIn) links.push(['/membres', 'Espace membres']);
  const items = <>
    {links.map(([href, label]) => <Link key={href} href={href} aria-current={active(href)}>{label}</Link>)}
    {signedIn ? <form action={logout}><button className="nav-button">Se déconnecter</button></form> :
      <><Link href="/login" aria-current={active('/login')}>Connexion</Link>
      <Link href="/signup" className="button button-small">Rejoindre <span aria-hidden="true">↗</span></Link></>}
  </>;
  return <>
    <nav className="desktop-nav" aria-label="Navigation principale">{items}</nav>
    <details className="mobile-nav" key={path}>
      <summary><span>Menu</span><span className="menu-lines" aria-hidden="true"/></summary>
      <nav aria-label="Navigation mobile">{items}</nav>
    </details>
  </>;
}
