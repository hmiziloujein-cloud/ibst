# Interact Big South Tunis

Site du club avec présentation des actions, calendrier public et espace membres pour publier et gérer les événements. L’interface est en français et s’adapte aux écrans mobiles et de bureau.

## Démarrage local

Prérequis Node.js 20.9 ou supérieur, npm et une base PostgreSQL Neon.

1. Installez les dépendances avec `npm install`.
2. Copiez `.env.example` vers `.env.local`.
3. Renseignez `DATABASE_URL` avec la chaîne de connexion Neon, `AUTH_SECRET` avec une valeur aléatoire de 32 caractères minimum et `CLUB_CODE` avec le code d’inscription du club.
4. Exécutez `schema.sql` dans l’éditeur SQL de Neon.
5. Lancez `npm run dev` et ouvrez http://localhost:3000.

Les pages publiques restent accessibles sans base de données. Le calendrier et les comptes nécessitent une connexion à Neon. Les membres connectés peuvent créer, modifier et supprimer les événements du calendrier partagé.

## Production

Sur Vercel, importez le dossier `ibst` comme projet Next.js. Ajoutez les trois variables d’environnement ci-dessus, initialisez la base avec `schema.sql`, puis déployez. Pour vérifier la compilation localement, lancez `npm run build`, puis `npm start`.

## Contenu et images

Les actions sont définies dans `lib/actions.js`. Les visuels d’origine du club sont dans `public/images/`. Le logo, la photo de groupe et les quatre visuels d’action proviennent du dossier de candidature et des chemins d’images référencés dans ses pages HTML.
