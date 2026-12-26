import Link from 'next/link';
import Image from 'next/image';
import PageHeading from '../components/PageHeading';
import { clubIntro } from '@/lib/site';

export const metadata = { title: 'Le club' };

export default function Club() {
  return <div className="interior">
    <PageHeading eyebrow="Qui sommes-nous" title="Le club"><span className="pre">{clubIntro}</span></PageHeading>
    <Image className="wide-photo" src="/images/equipe.jpg" alt="Les membres du club réunis à l’extérieur" width={2048} height={1365} sizes="(max-width: 1100px) 92vw, 1100px" />
    <div className="event-grid">
      <article className="panel"><h2>Agir</h2><p>Nous imaginons et menons des actions solidaires pour notre communauté.</p></article>
      <article className="panel"><h2>Ensemble</h2><p>Nous collaborons avec d’autres clubs Interact pour voir plus grand.</p></article>
      <article className="panel"><h2>Rejoindre</h2><p>Créez un compte : un responsable du club valide votre demande.</p>
        <p><Link className="text-link" href="/signup">Rejoindre le club →</Link></p></article>
    </div>
  </div>;
}
