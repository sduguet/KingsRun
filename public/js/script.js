const canvas = document.querySelector('#canvas');
const c = canvas.getContext('2d');

canvas.width = 1280;
canvas.height = 800;

const scaledCanvas = {
  width: canvas.width / 2.5,
  height: canvas.height / 2.5,
};

let userMaxLevel = localStorage.getItem('maxLevel');
if (!userMaxLevel) userMaxLevel = 1;

// HUD
const healthBar = document.querySelector('#healthBar');
const score = document.querySelector('.score')
const scoreUnit = score.querySelector('.score__unit');
const scoreDozen = score.querySelector('.score__dozen');
const scoreHundred = score.querySelector('.score__hundred');
const keysHUD = document.querySelector('.keys');
const keysNumber = document.querySelector('.keys__number');
const popupFinish = document.querySelector('.popup');
const resultLevel = popupFinish.querySelector('.info__level');
const resultScoreHundred = popupFinish.querySelector('.score__numbers--level .score__hundred');
const resultScoreDozen = popupFinish.querySelector('.score__numbers--level .score__dozen');
const resultScoreUnit = popupFinish.querySelector('.score__numbers--level .score__unit');
const resultHitsHundred = popupFinish.querySelector('.hits--level .hits__hundred');
const resultHitsDozen = popupFinish.querySelector('.hits--level .hits__dozen');
const resultHitsUnit = popupFinish.querySelector('.hits--level .hits__unit');
const resultTotalScoreHundred = popupFinish.querySelector('.score__numbers--total .score__hundred');
const resultTotalScoreDozen = popupFinish.querySelector('.score__numbers--total .score__dozen');
const resultTotalScoreUnit = popupFinish.querySelector('.score__numbers--total .score__unit');
const resultTotalHitsHundred = popupFinish.querySelector('.hits--total .hits__hundred');
const resultTotalHitsDozen = popupFinish.querySelector('.hits--total .hits__dozen');
const resultTotalHitsUnit = popupFinish.querySelector('.hits--total .hits__unit');
const resultMinDozen = popupFinish.querySelector('.temps .min-dozen');
const resultMinUnit = popupFinish.querySelector('.temps .min-unit');
const resultSecDozen = popupFinish.querySelector('.temps .sec-dozen');
const resultSecUnit = popupFinish.querySelector('.temps .sec-unit');
const resultMsDozen = popupFinish.querySelector('.temps .ms-dozen');
const resultMsUnit = popupFinish.querySelector('.temps .ms-unit');
const resultCumuleMinDozen = popupFinish.querySelector('.cumule .min-dozen');
const resultCumuleMinUnit = popupFinish.querySelector('.cumule .min-unit');
const resultCumuleSecDozen = popupFinish.querySelector('.cumule .sec-dozen');
const resultCumuleSecUnit = popupFinish.querySelector('.cumule .sec-unit');
const resultCumuleMsDozen = popupFinish.querySelector('.cumule .ms-dozen');
const resultCumuleMsUnit = popupFinish.querySelector('.cumule .ms-unit');
const btnNextLevel = popupFinish.querySelector('.info__next');

/* Chronometre */
const chrono = document.querySelector('.chrono');
const minDozen = document.querySelector('.chrono__min-dozen');
const minUnit = document.querySelector('.chrono__min-unit');
const secDozen = document.querySelector('.chrono__sec-dozen');
const secUnit = document.querySelector('.chrono__sec-unit');
const msDozen = document.querySelector('.chrono__ms-dozen');
const msUnit = document.querySelector('.chrono__ms-unit');

let min = 0,
  sec = 0,
  ms = 0;
  chronoActive = false;

let inMenu = false;

let cumuleMin = 0;
let cumuleSec = 0;
let cumuleMs = 0;

const controls = {
  left: 'q',
  right: 'd',
  jump: ' ',
  use: 'e'
};

const overlay = {
  opacity: 0,
};

const backgroundImageHeight = 800;

const camera = {
  position: {
    x: 0,
    y: 0,
  },
};

let run = 0;
let enemies = [];
let items;
let itemsCollision = [];
let globalCollisionBlocks = [];
let spawn;
let levels = {
  1: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        // Tuto (touches affichées) tant que le joueur n'a jamais terminé le niveau 1
        imageSrc: maxLevelCleared >= 1 ? './img/lvl1.png' : './img/lvl1-tuto.png',
        scale: 0.5,
      });

      items = itemsLevel1;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel1.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = [];

      spawn = {
        player : {
          x: 80,
          y: 570
        },
        camera: {
          x: 0,
          y: -backgroundImageHeight + scaledCanvas.height + 100
        }
      };
      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };

      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      run = 1;
    },
  },
  2: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        imageSrc: './img/lvl2.png',
        scale: .5,
      });

      items = itemsLevel2;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel2.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = [];

      spawn = {
        player : {
          x: 80,
          y: 700
        },
        camera: {
          x: 0,
          y: -backgroundImageHeight + scaledCanvas.height - 40
        }
      };
      // spawn = {
      //   player : {
      //     x: 500,
      //     y: 300
      //   },
      //   camera: {
      //     x: -300,
      //     y: -backgroundImageHeight + scaledCanvas.height + 300
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 1150,
      //     y: 550
      //   },
      //   camera: {
      //     x: -900,
      //     y: -backgroundImageHeight + scaledCanvas.height + 0
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 1) run = 2;
    },
  },
  3: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        imageSrc: './img/lvl3.png',
        scale: .5,
      });

      items = itemsLevel3;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel3.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = enemiesLvl3;
      enemies.forEach(enemy => {
        enemy.collisionBlocks = collisionBlocks;
      });

      spawn = {
        player : {
          x: 120,
          y: 500
        },
        camera: {
          x: 0,
          y: -backgroundImageHeight + scaledCanvas.height + 40
        }
      };
      // spawn = {
      //   player : {
      //     x: 1040,
      //     y: 500
      //   },
      //   camera: {
      //     x: -800,
      //     y: -backgroundImageHeight + scaledCanvas.height + 40
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 1100,
      //     y: 100
      //   },
      //   camera: {
      //     x: -700,
      //     y: -backgroundImageHeight + 750
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 100,
      //     y: 200
      //   },
      //   camera: {
      //     x: 0,
      //     y: -backgroundImageHeight + 700
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 2) run = 3;
    },
  },
  4: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        imageSrc: './img/lvl4.png',
        scale: .5,
      });

      items = itemsLevel4;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel4.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = enemiesLvl4;
      enemies.forEach(enemy => {
        enemy.collisionBlocks = collisionBlocks;
      });

      spawn = {
        player : {
          x: 160,
          y: 100
        },
        camera: {
          x: -100,
          y: -backgroundImageHeight + 790
        }
      };
      // spawn = {
      //   player : {
      //     x: 1100,
      //     y: 100
      //   },
      //   camera: {
      //     x: -800,
      //     y: -backgroundImageHeight + 750
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 1020,
      //     y: 280
      //   },
      //   camera: {
      //     x: -800,
      //     y: -backgroundImageHeight + 650
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 400,
      //     y: 450
      //   },
      //   camera: {
      //     x: -200,
      //     y: -backgroundImageHeight + 450
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 3) run = 4;
    },
  },
  5: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        scale: .5,
        imageSrc: './img/lvl5.png',
      });

      items = itemsLevel5;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel5.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = enemiesLvl5;
      enemies.forEach(enemy => {
        enemy.collisionBlocks = collisionBlocks;
      });

      spawn = {
        player : {
          x: 80,
          y: 720
        },
        camera: {
          x: 0,
          y: -backgroundImageHeight + scaledCanvas.height - 40 
        }
      };
      // spawn = {
      //   player : {
      //     x: 1100,
      //     y: 700
      //   },
      //   camera: {
      //     x: -800,
      //     y: -backgroundImageHeight + scaledCanvas.height - 40
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 1190,
      //     y: 90
      //   },
      //   camera: {
      //     x: -760,
      //     y: -backgroundImageHeight + scaledCanvas.height - 40 + 480
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 200,
      //     y: 100
      //   },
      //   camera: {
      //     x: 0,
      //     y: -backgroundImageHeight + scaledCanvas.height - 40 + 500
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 4) run = 5;
    },
  },
  6: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        scale: .5,
        imageSrc: './img/lvl6.png',
      });

      items = itemsLevel6;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel6.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = enemiesLvl6;
      enemies.forEach(enemy => {
        enemy.collisionBlocks = collisionBlocks;
      });

      spawn = {
        player : {
          x: 650,
          y: 710
        },
        camera: {
          x: -450,
          y: -backgroundImageHeight + scaledCanvas.height -30
        }
      };
      // spawn = {
      //   player : {
      //     x: 900,
      //     y: 60
      //   },
      //   camera: {
      //     x: -600,
      //     y: -backgroundImageHeight + scaledCanvas.height + 470
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 5) run = 6;
    },
  },
  7: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        scale: .5,
        imageSrc: './img/lvl7.png',
      });

      items = itemsLevel7;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel7.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = enemiesLvl7;
      enemies.forEach(enemy => {
        enemy.collisionBlocks = collisionBlocks;
      });

      spawn = {
        player : {
          x: 820,
          y: 710
        },
        camera: {
          x: -580,
          y: -backgroundImageHeight + scaledCanvas.height -30
        }
      };
      // spawn = {
      //   player : {
      //     x: 650 + 410,
      //     y: 500
      //   },
      //   camera: {
      //     x: -450 - 400,
      //     y: -backgroundImageHeight + scaledCanvas.height - 30 + 200
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 650 - 200,
      //     y: 500 - 300
      //   },
      //   camera: {
      //     x: -450 + 300,
      //     y: -backgroundImageHeight + scaledCanvas.height - 30 + 400
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 500,
      //     y: 50
      //   },
      //   camera: {
      //     x: -450 + 200,
      //     y: -backgroundImageHeight + scaledCanvas.height - 30 + 500
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 6) run = 7;
    },
  },
  8: {
    init: () => {
      background = new Sprite({
        position: {
          x: 0,
          y: 0,
        },
        scale: .5,
        imageSrc: './img/lvl8.png',
      });

      items = itemsLevel8;
      itemsCollision = [];
      items.forEach(item => {
        if (item.collision) itemsCollision.push(item);  
      });

      parsedCollisions = collisionsLevel8.parse2D();
      collisionBlocks = parsedCollisions.createObjectsFrom2D();
      player.collisionBlocks = collisionBlocks;
      globalCollisionBlocks = collisionBlocks;

      enemies = enemiesLvl8;
      enemies.forEach(enemy => {
        enemy.collisionBlocks = collisionBlocks;
      });

      spawn = {
        player : {
          x: 100,
          y: 600
        },
        camera: {
          x: 0,
          y: -backgroundImageHeight + scaledCanvas.height + 90
        }
      };
      // spawn = {
      //   player : {
      //     x: 900,
      //     y: 600
      //   },
      //   camera: {
      //     x: 0 - 700,
      //     y: -backgroundImageHeight + scaledCanvas.height + 90
      //   }
      // };
      // spawn = {
      //   player : {
      //     x: 300,
      //     y: 300
      //   },
      //   camera: {
      //     x: 0 - 100,
      //     y: -backgroundImageHeight + scaledCanvas.height + 300
      //   }
      // };

      player.position.x = spawn.player.x;
      player.position.y = spawn.player.y;

      camera.position = {
        x: spawn.camera.x,
        y: spawn.camera.y,
      };
      
      if (player.currentAnimation) player.currentAnimation.isActive = false;
      player.keys = 0;
      player.updateKey();

      if (run === 7) run = 8;
    },
  },
};

const gravity = .3;

const keys = {
  left: {
    pressed: false,
  },
  right: {
    pressed: false,
  },
  jump: {
    pressed: false,
  },
  use: {
    pressed: false,
  },
};


Setup();
function Setup() {
  levels[level].init();

  // Dialogue : Hello
  setTimeout(() => {
    dialogue.active = true;
    
    if ($random(1, 2) === 1) dialogue.switchSprite('hello');
    else  {
      dialogue.offset.x = 24;
      dialogue.switchSprite('hi');
    }
  
    setTimeout(() => {
      dialogue.active = false;
    }, 1000);
  }, 500);

  chronometer = setInterval(() => {
    if (chronoActive) timer();
  }, 10);

  Update();
  setInterval(Update, 1000 / 60);
}

function Update()
{
  c.fillStyle = '#3f3851';
  c.fillRect(0, 0, canvas.width, canvas.height);

  c.save();
  c.scale(2.5, 2.5);
  c.translate(camera.position.x, camera.position.y);
  background.draw();

  /* --- Collision Block --- */
  // collisionBlocks.forEach((collisionBlock) => {
  //   collisionBlock.update();
  // });
  
  items.forEach((item) => {
    item.update();
  });

  enemies.forEach(enemy => {
    enemy.checkForHorizontalCanvasCollision();
    enemy.update();
  });
  
  player.checkForHorizontalCanvasCollision();
  playerFallParticules.update();
  playerJumpParticules.update();
  player.update();
  playerRunParticules.update();
  playerBoxBreakParticules.update();
  dialogue.update();

  // Déplacer la caméra verticalement
  if (player.velocity.y < 0) {
    player.shouldPanCameraDown({ camera, canvas });
    /*
    if (player.lastDirection === 'right') player.switchSprite('Jump');
    else player.switchSprite('JumpLeft');*/
  } else if (player.velocity.y > 0) {
    player.shouldPanCameraUp({ camera, canvas });
    /*
    if (player.lastDirection === 'right') player.switchSprite('Fall');
    else player.switchSprite('FallLeft');*/
  }
  c.restore();

  c.save()
  c.globalAlpha = overlay.opacity;
  c.fillStyle = '#3f3851'
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.restore();

  if (player.entering) chronoActive = false;
}

/* Chronometre */
function timer() {
  if (player.entering) return;

  ms += 1;
  
  if (ms === 100) {
    msDozen.src = './img/score/numbers/0.png';
    ms = 0;
    
    sec += 1;
    
    if (sec === 60) {
      sec = 0;
      
      min += 1;
      minUnit.src = `./img/score/numbers/${min % 10}.png`;
      minDozen.src = `./img/score/numbers/${(min - (min % 10)) / 10}.png`;
    }

    secUnit.src = `./img/score/numbers/${sec % 10}.png`;
    secDozen.src = `./img/score/numbers/${(sec - (sec % 10)) / 10}.png`;
  } else {
    msDozen.src = `./img/score/numbers/${(ms - (ms % 10)) / 10}.png`;
  }
  msUnit.src = `./img/score/numbers/${ms % 10}.png`;
}

const sendLevelFinished = async() => {
  const time = (min * 10000) + (sec * 100) + ms;

  const req = await fetch('./writePB', {
    method: 'POST',
    body: JSON.stringify({
      currentLevel: level,
      nbDiamonds: player.score,
      nbDeaths: player.nbDeaths,
      nbHits: player.nbHits,
      time: time,
      // La run complète compte les 8 niveaux : elle est envoyée à la fin du niveau 8 (coffre « MERCI »)
      run: run === Object.keys(levels).length ? true : false,
      totalTime: `${cumuleMin}${cumuleSec}${cumuleMs}`,
      totalTime: `${(cumuleMin - (cumuleMin % 10)) / 10}${cumuleMin % 10}${(cumuleSec - (cumuleSec % 10)) / 10}${cumuleSec % 10}${(cumuleMs - (cumuleMs % 10)) / 10}${cumuleMs % 10}`,
      nbLevelsCleared: run,
      totalNbDiamonds: player.totalScore,
      totalNbDeaths: player.totalNbDeaths,
      totalNbHits: player.totalNbHits,
    }),
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    }
  })
 
  const res = await req.json();
  if (res) {
    //console.log(res);
  } else {
    console.log('error : ');
  }
}

// Ajoute le temps du niveau qui vient d'être terminé au chrono cumulé de la run
function addLevelTimeToCumule() {
  cumuleMs += ms;
  if (cumuleMs > 99) {
    cumuleMs -= 100;
    cumuleSec += 1;
  }

  cumuleSec += sec;
  if (cumuleSec >= 60) {
    cumuleSec -= 60;
    cumuleMin += 1;
  }

  cumuleMin += min;
}

// Fin du niveau final (8) : ouverture du coffre « MERCI ».
// Pas de fenêtre de fin de niveau ici : on met à jour les totaux de la run comme finishMenu(),
// puis on envoie le temps du niveau 8 et, si la run a été jouée d'une traite depuis le niveau 1,
// la run complète sur 8 niveaux.
function finishFinalLevel() {
  player.totalScore += player.score;
  player.totalNbHits += player.nbHits;
  player.totalNbDeaths += player.nbDeaths;
  addLevelTimeToCumule();

  sendLevelFinished();
}

function finishMenu() {
  inMenu = true;
  player.velocity.x = 0;
  player.velocity.y = 0;

  popupFinish.classList.remove('hide');

  // Level
  resultLevel.innerHTML = level;

  // Diamonds
  resultScoreHundred.src = scoreHundred.src;
  resultScoreDozen.src = scoreDozen.src;
  resultScoreUnit.src = scoreUnit.src;

  // Hits
  if (player.nbHits > 99) {
    resultHitsHundred.classList.remove('hide');

    resultHitsDozen.src = `./img/score/numbers/${(player.nbHits - (player.nbHits % 10)) / 10  % 10}.png`;
    resultHitsHundred.src = `./img/score/numbers/${(player.nbHits - (player.nbHits % 100)) / 100}.png`;
  } else {
    resultHitsHundred.classList.add('hide');
    resultHitsDozen.src = `./img/score/numbers/${(player.nbHits - (player.nbHits % 10)) / 10}.png`;
  }
  resultHitsUnit.src = `./img/score/numbers/${player.nbHits % 10}.png`;

  // Chrono
  resultMinDozen.src = minDozen.src;
  resultMinUnit.src = minUnit.src;
  resultSecDozen.src = secDozen.src;
  resultSecUnit.src = secUnit.src;
  resultMsDozen.src = msDozen.src;
  resultMsUnit.src = msUnit.src;

  // Score Total
  player.totalScore += player.score;

  resultTotalScoreUnit.src = './img/score/numbers/0.png';
  resultTotalScoreDozen.src = './img/score/numbers/0.png';
  resultTotalScoreHundred.src = './img/score/numbers/0.png';

  switch (true) {
    case player.totalScore <= 9:
      resultTotalScoreUnit.src = `./img/score/numbers/${player.totalScore}.png`;
      break;

    case player.totalScore <= 99:
      resultTotalScoreUnit.src = `./img/score/numbers/${player.totalScore % 10}.png`;
      resultTotalScoreDozen.src = `./img/score/numbers/${(player.totalScore - (player.totalScore % 10)) / 10 }.png`;
      break;

    case player.totalScore <= 999:
      resultTotalScoreUnit.src = `./img/score/numbers/${player.totalScore % 10}.png`;
      resultTotalScoreDozen.src = `./img/score/numbers/${(player.totalScore - (player.totalScore % 10)) / 10  % 10}.png`;
      resultTotalScoreHundred.src = `./img/score/numbers/${(player.totalScore - (player.totalScore % 100)) / 100}.png`;
      break;

    default:
      resultTotalScoreUnit.src = './img/score/numbers/9.png';
      resultTotalScoreDozen.src = './img/score/numbers/9.png';
      resultTotalScoreHundred.src = './img/score/numbers/9.png';
      break;
  }

  // Total hits
  player.totalNbHits += player.nbHits;

  if (player.totalNbHits > 99) {
    resultTotalHitsHundred.classList.remove('hide');

    resultTotalHitsDozen.src = `./img/score/numbers/${(player.totalNbHits - (player.totalNbHits % 10)) / 10  % 10}.png`;
    resultTotalHitsHundred.src = `./img/score/numbers/${(player.totalNbHits - (player.totalNbHits % 100)) / 100}.png`;
  } else {
    resultTotalHitsHundred.classList.remove('add');
    resultTotalHitsDozen.src = `./img/score/numbers/${(player.totalNbHits - (player.totalNbHits % 10)) / 10}.png`;
  }
  resultTotalHitsUnit.src = `./img/score/numbers/${player.totalNbHits % 10}.png`;

  // Total deaths
  player.totalNbDeaths += player.nbDeaths;


  // Chrono Cumulé
  addLevelTimeToCumule();
  
  resultCumuleMsUnit.src = `./img/score/numbers/${cumuleMs % 10}.png`;
  resultCumuleMsDozen.src = `./img/score/numbers/${(cumuleMs - (cumuleMs % 10)) / 10}.png`;
  resultCumuleSecUnit.src = `./img/score/numbers/${cumuleSec % 10}.png`;
  resultCumuleSecDozen.src = `./img/score/numbers/${(cumuleSec - (cumuleSec % 10)) / 10}.png`;
  resultCumuleMinUnit.src = `./img/score/numbers/${cumuleMin % 10}.png`;
  resultCumuleMinDozen.src = `./img/score/numbers/${(cumuleMin - (cumuleMin % 10)) / 10}.png`;
  
  sendLevelFinished();

  // Reset
  player.score = 0;
  player.updateScore();

  player.nbHits = 0;

  player.nbDeaths = 0;

  ms = 0;
  sec = 0;
  min = 0;
  msDozen.src = './img/score/numbers/0.png';
  msUnit.src = './img/score/numbers/0.png';
  secDozen.src = './img/score/numbers/0.png';
  secUnit.src = './img/score/numbers/0.png';
  minDozen.src = './img/score/numbers/0.png';
  minUnit.src = './img/score/numbers/0.png';
}

btnNextLevel.addEventListener('click', () => {
  inMenu = false;
  //player.entering = false;
  popupFinish.classList.add('hide');
})

const digicodeUpArrows = document.querySelectorAll('.digicode-list__arrowUp');
const digicodeDownArrows = document.querySelectorAll('.digicode-list__arrowDown');

digicodeUpArrows.forEach(arrow => {
  arrow.addEventListener('click', () => {
    const numberEle = arrow.parentNode.querySelector('.digicode-list__number');

    let i = parseInt(numberEle.dataset.value) + 1;
    if (i === 10) i = 0;

    numberEle.dataset.value = i;
    numberEle.src = numberEle.src.split('score/numbers/')[0] + `score/numbers/${i}.png`;
  })
})

digicodeDownArrows.forEach(arrow => { 
  arrow.addEventListener('click', () => {
    const numberEle = arrow.parentNode.querySelector('.digicode-list__number');

    let i = parseInt(numberEle.dataset.value) - 1;
    if (i === -1) i = 9;

    numberEle.dataset.value = i;
    numberEle.src = numberEle.src.split('score/numbers/')[0] + `score/numbers/${i}.png`;
  })
})

const digicodeBtn = document.querySelector('.digicode__btn');
let digicodeValidate = false;
digicodeBtn.addEventListener('click', () => {
  if(digicodeValidate) return;

  const led = document.querySelector('.digicode__led');
  const numbers = document.querySelectorAll('.digicode-list__number');
  let result = '';

  numbers.forEach(n => {
    result += n.dataset.value;
  })

  if (result === '5309417') {
    led.src = led.src.split('digicode/')[0] + `digicode/led-1.png`;
    digicodeValidate = true;

    items.forEach(item => {
      if (item.nature === 'door') {
        item.active = true;
        item.hitbox = item.savedHitbox;
      }

      if (item.nature === 'code') {
        item.hitbox.position.x = -1000;
        item.hitbox.position.y = -1000;
        item.active = false;
      }
    })

    setTimeout(() => {
      document.querySelector('.popup-digicode').classList.add('hide');
      inMenu = false;
    }, 1000);
  } else {
    led.src = led.src.split('digicode/')[0] + `digicode/led-0.png`;
    setTimeout(() => {
      if (!digicodeValidate) {
        led.src = led.src.split('digicode/')[0] + `digicode/led.png`;
      }
    }, 1000);
  }
})

const popups = document.querySelectorAll('.popup-digicode, .popup-message');
popups.forEach(popup => {
  popup.addEventListener('click', (e) => {
    if (
      e.target.classList.contains('popup-digicode') ||
      e.target.classList.contains('popup-message')
    ) {
      popup.classList.add('hide');
      inMenu = false;
    }
  })
})