import Spinner from './components/Spinner';

export default function Loading() {
  return <p className="loading" role="status"><Spinner /> Chargement…</p>;
}
