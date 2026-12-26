import { requireMember } from '@/lib/session';
import MemberTabs from './MemberTabs';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Espace membres', robots: { index: false } };

export default async function MembersLayout({ children }) {
  const me = await requireMember();
  return <div className="interior"><MemberTabs admin={me.role === 'admin'} />{children}</div>;
}
