// Port fidèle de pages/writePB.php : enregistre la fin d'un niveau (et de la run complète).
// La logique de comparaison des records (any% / 100% / no hit / no death) est identique à la version PHP.
import sql from './_lib/db.js';
import { getSession, readBody } from './_lib/session.js';

const int = (v) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : 0;
};

// Run complète = les 8 niveaux, niveau final compris. 100% = 7 niveaux x 5 diamants (le niveau 8 n'en a pas).
const RUN_LEVELS = 8;
const RUN_FULL_DIAMONDS = 7 * 5;

/**
 * Logique commune aux records "level" et "run" (dans le PHP le bloc était dupliqué).
 * `table` : 'recordlevel' | 'recordrun'
 * `full`  : nombre de diamants correspondant au 100%
 * `entry` : { time, nbDiamonds, nbDeaths, nbHits } du nouvel essai
 * `allPb` : records existants du joueur
 * `insert`: fonction qui insère le nouvel essai
 */
async function processRecords({ table, full, entry, allPb, insert }) {
  let isBeter = false;
  let raison = '';
  let alreadyInsert = false;

  if (allPb.length > 0) {
    for (const pb of allPb) {
      isBeter = false;

      if (entry.time < int(pb.time)) {
        isBeter = true;

        if (pb.nb_diamonds == full && entry.nbDiamonds != full) {
          isBeter = false;
          raison = '1';
        } else if (pb.nb_hits == 0 && entry.nbHits != 0) {
          isBeter = false;
          raison = '2';
        } else if (pb.nb_deaths == 0 && entry.nbDeaths != 0) {
          isBeter = false;
          raison = '3';
        }
      }

      if (isBeter) {
        // Delete old pb
        if (table === 'recordlevel') await sql`delete from recordlevel where id = ${pb.id}`;
        else await sql`delete from recordrun where id = ${pb.id}`;

        // Insert new pb
        if (!alreadyInsert) {
          await insert();
          alreadyInsert = true;
        }
      }
    }

    if (!alreadyInsert) {
      let alreadyExist = true;

      // Équivalent du switch (true) PHP : seul le premier cas vrai est évalué
      if (entry.nbDiamonds == full && entry.nbHits == 0) {
        // 100% - no hit
        for (const pb of allPb) {
          if (pb.nb_diamonds == full && pb.nb_hits == 0) {
            raison = 'aa';
            alreadyExist = false;
          }
        }
      } else if (entry.nbDiamonds == full && entry.nbDeaths == 0) {
        // 100% - no death
        for (const pb of allPb) {
          if (pb.nb_diamonds == full && pb.nb_deaths == 0 && pb.nb_hits != 0) {
            raison = 'bb';
            alreadyExist = false;
          }
        }
      } else if (entry.nbDiamonds == full) {
        // 100%
        for (const pb of allPb) {
          if (pb.nb_diamonds == full) {
            raison = 'cc';
            alreadyExist = false;
          }
        }
      } else if (entry.nbHits == 0) {
        // no hit
        for (const pb of allPb) {
          if (pb.nb_hits == 0 && pb.nb_diamonds != full) {
            alreadyExist = false;
            raison = 'dd';
          }
        }
      } else if (entry.nbDeaths == 0) {
        // no death
        for (const pb of allPb) {
          if (pb.nb_deaths == 0 && pb.nb_hits != 0 && pb.nb_diamonds != full) {
            alreadyExist = false;
            raison = 'ee';
          }
        }
      }

      if (alreadyExist) {
        raison = 'nouvelle categorie';
        await insert();
      }
    }
  } else {
    raison = 'solooo';
    await insert();
  }

  return { isBeter, raison };
}

export default async function handler(req, res) {
  const session = getSession(req);
  if (req.method !== 'POST' || !session) {
    return res.status(200).json({ error: 'error' });
  }

  const data = await readBody(req);
  const userId = session.id;
  const currentLevel = int(data.currentLevel);

  const [user] = await sql`select max_level_cleared from users where id = ${userId}`;
  if (!user) return res.status(200).json({ error: 'error' });

  // Max level
  if (currentLevel > user.max_level_cleared) {
    await sql`update users set max_level_cleared = ${currentLevel} where id = ${userId}`;
  }

  // PB niveau
  const [lvl] = await sql`select nb_diamonds from level where id = ${currentLevel}`;
  const levelNbDiamonds = lvl ? lvl.nb_diamonds : null;

  const allPbLevel = await sql`
    select id, time, nb_diamonds, nb_deaths, nb_hits
    from recordlevel
    where author = ${userId} and level_cleared = ${currentLevel}
  `;

  const levelEntry = {
    time: int(data.time),
    nbDiamonds: int(data.nbDiamonds),
    nbDeaths: int(data.nbDeaths),
    nbHits: int(data.nbHits),
  };

  const levelResult = await processRecords({
    table: 'recordlevel',
    full: levelNbDiamonds,
    entry: levelEntry,
    allPb: allPbLevel,
    insert: () => sql`
      insert into recordlevel (author, level_cleared, time, nb_diamonds, nb_deaths, nb_hits)
      values (${userId}, ${currentLevel}, ${levelEntry.time}, ${levelEntry.nbDiamonds}, ${levelEntry.nbDeaths}, ${levelEntry.nbHits})
    `,
  });

  // PB run complète : uniquement les runs sur les 8 niveaux (du niveau 1 au coffre « MERCI » du niveau 8)
  if (data.run && int(data.nbLevelsCleared) === RUN_LEVELS) {
    const nbLevelsCleared = int(data.nbLevelsCleared);
    const runEntry = {
      time: int(data.totalTime),          // "MMSSCC" envoyé en chaîne par script.js
      nbDiamonds: int(data.totalNbDiamonds),
      nbDeaths: int(data.totalNbDeaths),
      nbHits: int(data.totalNbHits),
    };

    const allPbRun = await sql`
      select id, time, nb_levels_cleared, nb_diamonds, nb_deaths, nb_hits
      from recordrun
      where author = ${userId}
    `;

    await processRecords({
      table: 'recordrun',
      full: RUN_FULL_DIAMONDS,
      entry: runEntry,
      allPb: allPbRun,
      insert: () => sql`
        insert into recordrun (author, nb_levels_cleared, time, nb_diamonds, nb_deaths, nb_hits)
        values (${userId}, ${nbLevelsCleared}, ${runEntry.time}, ${runEntry.nbDiamonds}, ${runEntry.nbDeaths}, ${runEntry.nbHits})
      `,
    });
  }

  res.status(200).json({
    reponse: data.time,
    isBeter: levelResult.isBeter,
    raison: levelResult.raison,
    alo: allPbLevel.length,
  });
}
