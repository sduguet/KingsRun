# The King's Run — installation et déploiement

Le jeu de plateforme d'origine (PHP + MySQL) refait sans PHP :

- **Jeu** : HTML/CSS/JavaScript statiques, dans `public/`. Les fichiers du jeu (`public/js/classes`, `public/js/data`, `script.js`, `utils.js`, `controlsListeners.js`, CSS) sont **copiés tels quels, sans aucune modification** : déplacements, physique, ennemis, chrono et niveaux sont exactement les mêmes.
- **Serveur** : des fonctions Vercel (`api/`) en Node.js, qui remplacent les pages PHP.
- **Base de données** : PostgreSQL (Supabase, Neon… au choix, voir plus bas).

## Ce qui correspond à quoi

| Ancien (PHP)                  | Nouveau                                        |
|-------------------------------|------------------------------------------------|
| `db.php`                      | `api/_lib/db.js` + variable `DATABASE_URL`     |
| `$_SESSION`                   | cookie signé (`api/_lib/session.js`)           |
| redirection vers `login` si pas connecté | `middleware.js` (côté serveur, avant l'envoi des pages) |
| `pages/login.php`             | `public/login.html` + `api/login.js`           |
| `pages/register.php`          | `public/register.html` + `api/register.js`     |
| `pages/levelSelection.php`    | `public/index.html` + `api/me.js`              |
| `pages/game.php`              | `public/game.html` + `api/me.js`               |
| `pages/writePB.php`           | `api/writePB.js` (même logique, ligne à ligne) |
| `pages/ladder.php`            | `public/ladder.html` + `api/ladder.js`         |
| tables `user`, `level`, …     | `db/schema.sql`                                |

Les URLs restent les mêmes : `/`, `/game`, `/ladder`, `/login`, `/register`. `/logout` a été ajouté pour se déconnecter.

`script.js` appelle toujours `./writePB` : Vercel le redirige vers `api/writePB` (voir `vercel.json`).

## Mise en ligne (gratuite)

### 1. Créer la base de données

**Option A — Neon** (recommandée pour un jeu qui peut rester sans visite pendant des semaines)
1. Crée un compte sur https://neon.com, puis un projet (région Europe, par ex. Frankfurt).
2. Dans *SQL Editor*, colle le contenu de `db/schema.sql` et exécute-le.
3. Copie la *connection string* (version « pooled », avec `-pooler` dans l'adresse).

Tu peux aussi créer la base Neon directement depuis Vercel (onglet *Storage* du projet > *Neon*) : la variable `DATABASE_URL` est alors ajoutée toute seule.

**Option B — Supabase**
1. Crée un projet sur https://supabase.com (région Paris ou Frankfurt).
2. *SQL Editor* > *New query* : colle `db/schema.sql` et exécute.
3. *Connect* (ou *Project Settings > Database*) : copie la chaîne **Transaction pooler** (port `6543`) et remplace `[YOUR-PASSWORD]` par le mot de passe de la base.

⚠️ Sur le plan gratuit de Supabase, un projet sans activité pendant 7 jours est mis en pause (les données sont conservées, il suffit de cliquer sur *Resume*). Neon, lui, ne met pas le projet en pause : la base s'endort après 5 minutes sans requête et se réveille en moins d'une seconde.

### 2. Déployer sur Vercel

1. Mets le dossier `KingsRun` sur GitHub (nouveau dépôt, puis *push*).
2. Sur https://vercel.com : *Add New… > Project*, importe le dépôt. Framework : **Other**. Laisse les autres réglages par défaut.
3. Dans *Environment Variables*, ajoute :
   - `DATABASE_URL` = la chaîne de connexion de l'étape 1
   - `SESSION_SECRET` = une longue chaîne aléatoire (par ex. le résultat de `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
4. *Deploy*. Le jeu est en ligne sur `https://<nom-du-projet>.vercel.app`.

Sans GitHub : `npm i -g vercel`, puis `vercel` dans le dossier (et ajoute les deux variables avec `vercel env add`).

### Lancer en local

```bash
npm install
cp .env.example .env.local   # puis remplis DATABASE_URL et SESSION_SECRET
npm run local                # puis ouvre http://localhost:3000
```

`npm run local` lance `scripts/local-server.mjs`, un petit serveur qui fait comme Vercel (pages, `api/`, rewrites) sans compte ni CLI Vercel.
`npx vercel dev` marche aussi, mais sous Windows il faut activer le *Mode développeur* (Paramètres > Système > Pour les développeurs), sinon la CLI échoue avec une erreur `EPERM ... symlink`.

## Récupérer les anciens comptes et records (facultatif)

Les mots de passe de la version PHP (hash `password_hash`, format `$2y$`) sont compatibles : les anciens joueurs pourront se connecter avec leur mot de passe actuel.
Pour importer un export MySQL (phpMyAdmin > Exporter), adapte les noms de colonnes :

```sql
insert into users (id, username, password, max_level_cleared) values (...);          -- ancienne table user(id, username, password, maxLevelCleared)
insert into recordlevel (author, level_cleared, time, nb_diamonds, nb_deaths, nb_hits, date) values (...);
insert into recordrun   (author, nb_levels_cleared, time, nb_diamonds, nb_deaths, nb_hits, date) values (...);
select setval('users_id_seq', (select max(id) from users));                          -- après import des users
```

## Ce qui a changé (hors jeu)

- `img/king/hiding/jumpRight.png` a été renommé en `JumpRight.png` : le code demande `JumpRight.png`. Sous Windows la casse ne compte pas, mais Vercel tourne sous Linux et l'image n'aurait pas chargé.
- Classement « Run complète » en 100% : le PHP filtrait sur 30 diamants (6×5) et affichait « /35 » ou « /25 » selon la ligne, alors qu'une run de 7 niveaux enregistre 35 diamants. Le nouveau classement utilise 35 partout, comme `writePB`.
- Les pseudos sont affichés comme texte (le PHP les insérait directement dans le HTML).
- Les pages « draft / lobby » (multijoueur commencé mais pas terminé) n'ont pas été reprises.
- Le niveau 8 apparaît dans la sélection des niveaux (il est dans `db/schema.sql`). Pour revenir à 7 niveaux visibles : `delete from level where id = 8;`.
