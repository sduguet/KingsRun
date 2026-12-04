// Équivalent de pages/register.php (traitement du formulaire)
import bcrypt from 'bcryptjs';
import sql from './_lib/db.js';
import { setSession, readBody } from './_lib/session.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const body = await readBody(req);
  const username = (body.registerUsername || '').toString().trim();
  const password = (body.registerPassword || '').toString();

  const back = (error) => {
    res.statusCode = 303;
    res.setHeader('Location', `/register?error=${encodeURIComponent(error)}`);
    res.end();
  };

  if (!username || !password) return back('Champs manquants');
  if (username.length > 30) return back('Pseudo trop long');

  const existing = await sql`select id from users where username = ${username}`;
  if (existing.length !== 0) return back('Pseudo déjà utilisé');

  // Même coût que la version PHP (PASSWORD_BCRYPT, cost 12)
  const hash = bcrypt.hashSync(password, 12);

  let user;
  try {
    [user] = await sql`
      insert into users (username, password)
      values (${username}, ${hash})
      returning id, username
    `;
  } catch (e) {
    if (e.code === '23505') return back('Pseudo déjà utilisé');
    throw e;
  }

  setSession(res, user);
  res.statusCode = 303;
  res.setHeader('Location', '/');
  res.end();
}
