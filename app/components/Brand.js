import Link from 'next/link';
import Image from 'next/image';

export function Brand() {
  return <Link href="/" className="brand" aria-label="Interact Big South Tunis, accueil">
    <span className="brand-logo"><Image src="/images/logo.png" alt="" width={130} height={57} /></span>
    <span>Interact <strong>Big South</strong><small>TUNIS · ASSOCIATION</small></span>
  </Link>;
}
