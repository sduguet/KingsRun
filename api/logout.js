import { clearSession } from './_lib/session.js';

export default function handler(req, res) {
  clearSession(res);
  res.statusCode = 303;
  res.setHeader('Location', '/login');
  res.end();
}
