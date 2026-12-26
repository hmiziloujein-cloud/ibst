export default function PasswordFields() {
  return <>
    <h2>Mot de passe</h2>
    <label>Mot de passe actuel<input name="current" type="password" autoComplete="current-password" required /></label>
    <label>Nouveau mot de passe<input name="password" type="password" minLength={8} maxLength={72} autoComplete="new-password" required /></label>
  </>;
}
