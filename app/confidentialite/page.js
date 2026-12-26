import Link from 'next/link';
import PageHeading from '../components/PageHeading';

export const metadata = { title: 'Confidentialité' };

export default function Privacy() {
  return <div className="interior prose">
    <PageHeading eyebrow="Vos données" title="Confidentialité" />
    <h2>Ce que nous enregistrons</h2>
    <p>Le nom et l’email que vous saisissez pour créer un compte, participer à un événement ou nous écrire, ainsi que le contenu de votre message. Les mots de passe sont conservés sous forme chiffrée.</p>
    <p>Pour limiter les abus, l’adresse IP est utilisée lors de l’envoi des formulaires.</p>
    <h2>Utilisation</h2>
    <p>Ces informations servent uniquement à la vie du club. Elles ne sont ni vendues ni utilisées pour de la publicité. Seul un cookie de connexion est déposé, pour les membres.</p>
    <h2>Vos droits</h2>
    <p>Pour consulter, corriger ou supprimer vos données, <Link href="/contact">écrivez-nous</Link>.</p>
  </div>;
}
