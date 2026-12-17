# Game Tracker

Pour ce TP de TypeScript, j’ai créé une application pour suivre ma progression dans mes jeux vidéo. Je peux ajouter un jeu, noter mon temps de jeu et filtrer ma bibliothèque par titre, statut ou plateforme.

## Lancer le projet

J’ai utilisé Node.js 24 et npm. Toutes les commandes se lancent à la racine du projet.

Créer deux fichiers de configuration.

**`backend/.env`**

```dotenv
PORT=3001
FRONTEND_URL=http://localhost:3000
DATABASE_PATH=database.sqlite
```

**`frontend/.env`**

```dotenv
NUXT_PUBLIC_API_BASE=http://localhost:3001
```

À la première installation, lancer ces commandes pour installer les dépendances, compiler le module partagé et ajouter quelques jeux, genres et plateformes dans SQLite.

```bash
npm install
npm run build:shared
npm run seed -w backend
```

Ensuite, lancer `npm run dev:back` dans un terminal et `npm run dev:front` dans un autre.

Ouvrir [Game Tracker](http://localhost:3000). Pour voir les données renvoyées par l’API, aller sur [localhost:3001/games](http://localhost:3001/games).

## Comment ça marche ?

Le frontend utilise Nuxt et Tailwind CSS. Quand j’ajoute un jeu, le formulaire envoie les données à l’API NestJS. Le backend les valide puis les enregistre dans SQLite avec TypeORM.

J’ai regroupé les DTO et les Presenters dans `shared/` pour partager les mêmes types entre le front et le back. Par exemple, le temps de jeu est enregistré en minutes et le Presenter transforme `150` en « 2 h 30 min » pour l’affichage.

## Notions TypeScript travaillées

- `Omit`, `Partial` et `Pick` pour définir les données de création, de modification et d’affichage d’un jeu.
- `Class<T>` et `toPresenter<T>()` pour transformer les DTO en Presenters avec `plainToInstance`.
- `unknown` et le garde de type `isApiError` pour vérifier le contenu d’une erreur avant de l’afficher.

