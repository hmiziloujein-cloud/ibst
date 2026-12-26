import Image from 'next/image';

export default function EventPhoto({ event, className = 'event-photo' }) {
  if (!event.uploaded) return null;
  return <Image className={className} src={`/media/events/${event.id}`} alt={'Visuel de ' + event.title} width={800} height={600} unoptimized />;
}
