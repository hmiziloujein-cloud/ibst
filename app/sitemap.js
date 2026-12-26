import { listEvents } from '@/lib/data';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const events = await listEvents().catch(() => []);
  return ['', '/le-club', '/actions', '/events', '/contact', '/signup', '/confidentialite', ...events.map(e => `/events/${e.id}`)]
    .map(path => ({ url: site.url + path }));
}
