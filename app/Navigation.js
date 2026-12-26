'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/lib/server-actions';

export default function Navigation({ signedIn }) {
  const path = usePathname();
  const links = [['/', 'Accueil'], ['/actions', 'Nos actions'], ['/events', 'Événements']];
  if (signedIn) links.push(['/membres', 'Espace membres']);
  const items = <>
    {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
    {signedIn ? <form action={logout}><button className="nav-button">Se déconnecter</button></form> :
      <><Link href="/login" aria-current={path === '/login' ? 'page' : undefined}>Connexion</Link>
      <Link href="/signup" className="button button-small">Rejoindre le club <span aria-hidden="true">↗</span></Link></>}
  </>;
  return <>
    <nav className="desktop-nav" aria-label="Navigation principale">{items}</nav>
    <details className="mobile-nav" key={path}>
      <summary aria-label="Ouvrir le menu"><span>Menu</span><span className="menu-lines" aria-hidden="true"/></summary>
      <nav aria-label="Navigation mobile">{items}</nav>
    </details>
  </>;
}
