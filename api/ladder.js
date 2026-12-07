// Port de la partie données de pages/ladder.php (classement).
// GET /api/ladder?level=1|2|...|run&toggle=on&nohit=on&nodeath=on
import sql from './_lib/db.js';
import { getSession } from './_lib/session.js';

// Run complète = 8 niveaux (seules les runs à 8 niveaux sont affichées).
// 100% = 7 niveaux x 5 diamants, le niveau final (8) n'ayant aucun diamant (même valeur que writePB).
const RUN_LEVELS = 8;
const RUN_FULL_DIAMONDS = 7 * 5;
const LEVEL_FULL_DIAMONDS = 5;
const FINAL_LEVEL = 8;

function filters(alias, { tri100, triNoHit, triNoDeath }, full, runOnly = false) {
  const col = (name) => sql(`${alias}.${name}`);
  return sql`
    ${runOnly ? sql`and ${col('nb_levels_cleared')} = ${RUN_LEVELS}` : sql``}
    ${triNoHit ? sql`and ${col('nb_hits')} = 0` : sql``}
    ${triNoDeath ? sql`and ${col('nb_deaths')} = 0` : sql``}
    ${tri100 ? sql`and ${col('nb_diamonds')} = ${full}` : sql``}
  `;
}

async function callRecordLevel(userId, level, tri) {
  const full = level === FINAL_LEVEL ? 0 : LEVEL_FULL_DIAMONDS;

  const records = await sql`
    select r1.*, u.username
    from recordlevel r1
    join users u on r1.author = u.id
    where r1.level_cleared = ${level}
    ${filters('r1', tri, full)}
    and r1.time = (
      select min(r2.time)
      from recordlevel r2
      where r2.level_cleared = ${level}
      and r2.author = r1.author
      ${filters('r2', tri, full)}
    )
    order by r1.time asc
    limit 10
  `;

  const [pb] = await sql`
    select * from recordlevel t
    where t.author = ${userId}
    and t.level_cleared = ${level}
    ${filters('t', tri, full)}
    order by t.time asc
    limit 1
  `;

  let pbRank = '';
  if (pb) {
    const [{ rank }] = await sql`
      select count(*) + 1 as rank
      from recordlevel r1
      join users u on r1.author = u.id
      where r1.level_cleared = ${level}
      and r1.time = (
        select min(r2.time)
        from recordlevel r2
        where r2.level_cleared = ${level}
        and r2.author = r1.author
        and r2.time < ${pb.time}
        ${filters('r2', tri, full)}
      )
      and r1.time < ${pb.time}
      ${filters('r1', tri, full)}
    `;
    pbRank = Number(rank);
  }

  return { records, pb: pb || null, pb_rank: pbRank, full };
}

async function callRecordRun(userId, tri) {
  const full = RUN_FULL_DIAMONDS;

  const records = await sql`
    select r1.*, u.username
    from recordrun r1
    join users u on r1.author = u.id
    where true
    ${filters('r1', tri, full, true)}
    and r1.time = (
      select min(r2.time)
      from recordrun r2
      where r2.author = r1.author
      ${filters('r2', tri, full, true)}
    )
    order by r1.time asc
    limit 10
  `;

  const [pb] = await sql`
    select * from recordrun t
    where t.author = ${userId}
    ${filters('t', tri, full, true)}
    order by t.time asc
    limit 1
  `;

  let pbRank = '';
  if (pb) {
    const [{ rank }] = await sql`
      select count(*) + 1 as rank
      from recordrun r1
      join users u on r1.author = u.id
      where r1.time = (
        select min(r2.time)
        from recordrun r2
        where r2.author = r1.author
        and r2.time < ${pb.time}
        ${filters('r2', tri, full, true)}
      )
      and r1.time < ${pb.time}
      ${filters('r1', tri, full, true)}
    `;
    pbRank = Number(rank);
  }

  return { records, pb: pb || null, pb_rank: pbRank, full };
}

export default async function handler(req, res) {
  const session = getSession(req);
  if (!session) return res.status(401).json({ error: 'not logged in' });

  const q = req.query || Object.fromEntries(new URL(req.url, 'http://x').searchParams);
  const level = q.level || '1';

  // Même priorité que le PHP : "nohit" l'emporte sur "nodeath"
  const tri = {
    tri100: !!q.toggle,
    triNoHit: !!q.nohit,
    triNoDeath: !q.nohit && !!q.nodeath,
  };

  let ladder;
  if (level === 'run') {
    ladder = await callRecordRun(session.id, tri);
  } else {
    const n = parseInt(level, 10);
    if (!Number.isFinite(n)) return res.status(400).json({ error: 'bad level' });
    ladder = await callRecordLevel(session.id, n, tri);
  }

  const clean = (r) => r && ({
    author: r.author,
    username: r.username,
    time: r.time,
    nbHits: r.nb_hits,
    nbDeaths: r.nb_deaths,
    nbDiamonds: r.nb_diamonds,
    date: r.date,
  });

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    userId: session.id,
    full: ladder.full,
    records: ladder.records.map(clean),
    pb: clean(ladder.pb),
    pb_rank: ladder.pb_rank,
  });
}
