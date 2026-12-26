export default function Honeypot() {
  return <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />;
}
