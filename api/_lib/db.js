// Connexion PostgreSQL (remplace db.php).
// DATABASE_URL est fourni par Supabase, Neon, etc. (voir README).
import postgres from 'postgres';

let sql = globalThis.__kingsrunSql;

if (!sql) {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error('DATABASE_URL manquante (voir README)');

  const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url);

  sql = postgres(url, {
    ssl: isLocal ? false : 'require',
    max: 1,              // une connexion par fonction serverless
    prepare: false,      // requis par les poolers en mode "transaction" (Supabase :6543, Neon -pooler)
    idle_timeout: 20,
  });
  globalThis.__kingsrunSql = sql;
}

export default sql;
