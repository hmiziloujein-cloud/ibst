import { getEvent } from '@/lib/data';
import { site } from '@/lib/site';

const escape = text => text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
const compact = date => date.toISOString().slice(0, 10).replaceAll('-', '');

export async function GET(_, { params }) {
  const event = await getEvent((await params).id);
  if (!event) return new Response('Introuvable', { status: 404 });
  const start = new Date(`${event.day}T12:00:00Z`);
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Interact Big South Tunis//FR', 'BEGIN:VEVENT',
    `UID:event-${event.id}@${new URL(site.url).hostname}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART;VALUE=DATE:${compact(start)}`,
    `DTEND;VALUE=DATE:${compact(new Date(start.getTime() + 86400000))}`,
    `SUMMARY:${escape(event.title)}`, `LOCATION:${escape(event.place)}`, `DESCRIPTION:${escape(event.description)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="evenement-${event.id}.ics"`,
    },
  });
}
