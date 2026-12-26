# Interact Big South Tunis

Site du club : présentation, actions solidaires, calendrier des événements avec inscription, formulaire de contact et espace membres. Interface en français, adaptée au mobile.

## Démarrer en local

Node.js 20.9 ou plus récent :

```bash
npm install
```

```bash
npm run dev
```

Ouvrez http://localhost:3000. Aucune configuration n'est nécessaire : une base embarquée est créée dans `.data/`, et le premier compte créé devient administrateur.

## Qui peut faire quoi

| | Visiteur | Membre validé | Administrateur |
|---|---|---|---|
| Voir le site, participer à un événement, écrire au club | ✓ | ✓ | ✓ |
| Gérer événements, participants et actions | | | ✓ |
| Lire les messages | | | ✓ |
| Valider, supprimer, promouvoir des membres, réinitialiser un mot de passe | | | ✓ |
| Voir son poste, son statut, ses actions, formations et les tâches de ses commissions | | ✓ | ✓ |
| Remplir les fiches des membres et gérer les tâches des commissions | | | ✓ |

Une demande d'adhésion reste en attente jusqu'à sa validation dans **Espace membres → Membres**.

## Mettre en ligne (Vercel + Neon)

1. Créez une base PostgreSQL sur [Neon](https://neon.tech), région Francfort, et copiez l'adresse « pooled ».
2. Reliez le dossier à un projet Vercel : `npx vercel link`.
3. Ajoutez les variables, une par une, avec `npx vercel env add NOM production` : `DATABASE_URL`, `AUTH_SECRET` (`openssl rand -base64 32`), `ADMIN_EMAIL`, et pour les emails `SMTP_USER` et `SMTP_PASS`.
4. Déployez avec `npx vercel --prod`, puis créez tout de suite le compte avec `ADMIN_EMAIL` : c'est le premier administrateur.

La base en ligne démarre vide : les comptes et contenus créés en local ne sont pas copiés.

Le schéma (`schema.sql`) est appliqué automatiquement. Les comptes d'une ancienne version restent actifs avec le rôle membre ; l'administrateur se nomme une fois dans l'éditeur SQL de Neon :

```sql
update members set role = 'admin' where email = 'vous@exemple.tn';
```

## Vérifier

```bash
npm run lint
```

```bash
npm test
```

```bash
npm run build
```

`npm start` en local (http) demande `COOKIE_INSECURE=1` pour pouvoir se connecter.

## Organisation

- `app/` : pages et composants
- `lib/` : base de données, sessions, validation ; `lib/server/` contient les actions de formulaire
- `schema.sql` : tables et actions d'origine du club
- `public/images/` : visuels du club

## Emails du site

Les messages et les inscriptions sont toujours visibles dans l'espace membres. Pour les recevoir aussi par email, définir `SMTP_USER` (l'adresse Gmail du club) et `SMTP_PASS` (un [mot de passe d'application Google](https://myaccount.google.com/apppasswords), pas le mot de passe du compte) dans `.env.local` ou sur Vercel. Le destinataire se change dans Espace membres → Réglages.
