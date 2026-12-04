// Infos du joueur connecté : pseudo + maxLevelCleared (+ liste des niveaux pour la sélection).
// Remplace les requêtes faites en haut de levelSelection.php et game.php.
import sql from './_lib/db.js';
import { getSession } from './_lib/session.js';

export default async function handler(req, res) {
  const session = getSession(req);
  if (!session) return res.status(401).json({ error: 'not logged in' });

  const [user] = await sql`select id, username, max_level_cleared from users where id = ${session.id}`;
  if (!user) return res.status(401).json({ error: 'not logged in' });

  const levels = await sql`select level from level order by level asc`;

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    username: user.username,
    maxLevelCleared: user.max_level_cleared,
    levels: levels.map((l) => l.level),
  });
}
