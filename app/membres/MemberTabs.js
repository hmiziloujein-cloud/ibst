'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '../components/Icon';

export default function MemberTabs({ admin }) {
  const path = usePathname();
  const tabs = [['/membres', 'Tableau de bord', 'home'],
    ...(admin ? [['/membres/evenements', 'Événements', 'calendar'], ['/membres/actions', 'Actions', 'star'], ['/membres/taches', 'Tâches', 'tasks'], ['/membres/equipe', 'Membres', 'users'], ['/membres/messages', 'Messages', 'mail'],
      ['/membres/reglages', 'Réglages', 'settings']] : []), ['/membres/compte', 'Mon compte', 'user']];
  return <nav className="tabs" aria-label="Espace membres">
    {tabs.map(([href, label, icon]) => {
      const current = path === href || (href !== '/membres' && path.startsWith(`${href}/`));
      return <Link key={href} href={href} aria-current={current ? 'page' : undefined}><Icon name={icon} />{label}</Link>;
    })}
  </nav>;
}
