// Équivalent de pages/login.php (traitement du formulaire)
import bcrypt from 'bcryptjs';
import sql from './_lib/db.js';
import { setSession, readBody } from './_lib/session.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const body = await readBody(req);
  const username = (body.loginUsername || '').toString();
  const password = (body.loginPassword || '').toString();

  const back = (error) => {
    res.statusCode = 303;
    res.setHeader('Location', `/login?error=${encodeURIComponent(error)}`);
    res.end();
  };

  if (!username || !password) return back('Champs manquants');

  const rows = await sql`select id, username, password from users where username = ${username}`;

  if (rows.length === 0) return back('Pseudo inconnu');

  // PHP password_hash() produit des hash "$2y$" : bcryptjs les accepte, les anciens comptes restent valides.
  if (!bcrypt.compareSync(password, rows[0].password)) return back('Mausvais mot de passe');

  setSession(res, rows[0]);
  res.statusCode = 303;
  res.setHeader('Location', '/');
  res.end();
}
