import Form from 'next/form';
import Link from 'next/link';
import Icon from '../../components/Icon';
import PageHeading from '../../components/PageHeading';
import { commissions } from '@/lib/commissions';
import { searchMembers } from '@/lib/data';
import { requireAdmin } from '@/lib/session';

export default async function Team({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const q = String(params.q ?? '').trim().slice(0, 100);
  const filter = String(params.filtre ?? '');
  const { members, total, pages, page } = await searchMembers({ q, filter, page: Number.parseInt(params.page, 10) || 1 });
  const link = n => `/membres/equipe?${new URLSearchParams({ q, filtre: filter, page: n })}`;
  return <>
    <PageHeading eyebrow="Administration" title="Membres">Ouvrez une fiche pour gérer le poste, les commissions et les droits.</PageHeading>
    <Form action="/membres/equipe" className="search panel" key={`${q}-${filter}`}>
      <label>Recherche<input name="q" type="search" defaultValue={q} placeholder="Nom, email ou poste" maxLength={100} /></label>
      <label>Filtre<select name="filtre" defaultValue={filter}>
        <option value="">Tous les membres</option><option value="pending">En attente</option>
        <option value="admin">Administrateurs</option><option value="inactive">Non actifs</option>
        {Object.entries(commissions).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select></label>
      <button className="btn" type="submit"><Icon name="search" />Rechercher</button>
    </Form>
    <p className="muted" role="status">{total} résultat{total > 1 ? 's' : ''}</p>
    <section className="panel">
      {members.length === 0 && <p>Aucun membre trouvé.</p>}
      {members.map(m => <Link className="member-row" href={`/membres/equipe/${m.id}`} key={m.id}>
        <span className="avatar" aria-hidden="true">{m.name.slice(0, 1).toUpperCase()}</span>
        <span><strong>{m.name}</strong><span className="muted">{m.email}{m.post && ` · ${m.post}`}</span></span>
        <span className="badges">
          {m.status === 'pending' && <span className="badge">En attente</span>}
          {m.role === 'admin' && <span className="badge">Admin</span>}
          <span className={m.is_active ? 'badge ok' : 'badge late'}>{m.is_active ? 'Actif' : 'Non actif'}</span>
        </span>
      </Link>)}
    </section>
    {pages > 1 && <nav className="pagination" aria-label="Pages">
      {page > 1 && <Link href={link(page - 1)}>Précédent</Link>}
      <span>Page {page} sur {pages}</span>
      {page < pages && <Link href={link(page + 1)}>Suivant</Link>}
    </nav>}
  </>;
}
