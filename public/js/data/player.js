const player = new Player({
  position: {
    x: 80,
    y: 570,
  },
  collisionBlocks,
  imageSrc: './img/king/IdleRight.png',
  frameRate: 11,
  animations: {
    idleRight: {
      imageSrc: './img/king/IdleRight.png',
      frameRate: 11,
      frameBuffer: 8,
      loop: true,
    },
    idleLeft: {
      imageSrc: './img/king/IdleLeft.png',
      frameRate: 11,
      frameBuffer: 8,
      loop: true,
    },
    runRight: {
      imageSrc: './img/king/RunRight.png',
      frameRate: 8,
      frameBuffer: 4,
      loop: true,
    },
    runLeft: {
      imageSrc: './img/king/RunLeft.png',
      frameRate: 8,
      frameBuffer: 4,
      loop: true,
    },
    attackRight: {
      imageSrc: './img/king/AttackRight.png',
      frameRate: 3,
      frameBuffer: 8,
      loop: false,
    },
    attackLeft: {
      imageSrc: './img/king/AttackLeft.png',
      frameRate: 3,
      frameBuffer: 8,
      loop: false,
    },
    jumpRight: {
      imageSrc: './img/king/JumpRight.png',
      frameRate: 1,
      frameBuffer: 2,
      loop: true,
    },
    jumpLeft: {
      imageSrc: './img/king/JumpLeft.png',
      frameRate: 1,
      frameBuffer: 2,
      loop: true,
    },
    fallRight: {
      imageSrc: './img/king/FallRight.png',
      frameRate: 1,
      frameBuffer: 2,
      loop: true,
    },
    fallLeft: {
      imageSrc: './img/king/FallLeft.png',
      frameRate: 1,
      frameBuffer: 2,
      loop: true,
    },
    groundRight: {
      imageSrc: './img/king/GroundRight.png',
      frameRate: 1,
      frameBuffer: 2,
      loop: true,
    },
    groundLeft: {
      imageSrc: './img/king/GroundLeft.png',
      frameRate: 1,
      frameBuffer: 2,
      loop: true,
    },
    hitLeft: {
      imageSrc: './img/king/HitLeft.png',
      frameRate: 2,
      frameBuffer: 6,
      loop: true,
    },
    hitRight: {
      imageSrc: './img/king/HitRight.png',
      frameRate: 2,
      frameBuffer: 6,
      loop: true,
    },
    deadLeft: {
      imageSrc: './img/king/DeadLeft.png',
      frameRate: 4,
      frameBuffer: 30,
      loop: false,
    },
    deadRight: {
      imageSrc: './img/king/DeadRight.png',
      frameRate: 4,
      frameBuffer: 30,
      loop: false,
    },
    doorInLeft: {
      imageSrc: './img/king/DoorInLeft.png',
      frameRate: 8,
      frameBuffer: 8,
      loop: false,
      onComplete: () => {
        gsap.to(overlay, {
          opacity: 1,

          onComplete: () => {
            finishMenu();

            level += 1;
            if (level > Object.keys(levels).length) level = 1;

            if (level > userMaxLevel) {
              userMaxLevel = level;
              localStorage.setItem('maxLevel', userMaxLevel);
            }

            levels[level].init();

            player.switchSprite('doorOutRight');

            gsap.to(overlay, {
              opacity: 0,
            });
          },
        })
      },
    },
    doorInRight: {
      imageSrc: './img/king/DoorInRight.png',
      frameRate: 8,
      frameBuffer: 8,
      loop: false,
      onComplete: () => {
        gsap.to(overlay, {
          opacity: 1,

          onComplete: () => {
            finishMenu();

            level += 1;
            if (level > Object.keys(levels).length) level = 1;

            if (level > userMaxLevel) {
              userMaxLevel = level;
              localStorage.setItem('maxLevel', userMaxLevel);
            }

            levels[level].init();
    
            player.annimPlayed = true
            player.switchSprite('doorOutRight');

            gsap.to(overlay, {
              opacity: 0,
            });
          },
        })
      },
    },
    // doorOutLeft: {
    //   frameRate: 8,
    //   frameBuffer: 4,
    //   loop: true,
    //   imageSrc: './img/king/DoorOutLeft.png',
    //   onComplete: () => {
    //     player.annimPlayed = false;
    //     player.lastDirection = 'Left';
    //     player.switchSprite('idleLeft');
    //   }
    // },
    doorOutRight: {
      frameRate: 8,
      frameBuffer: 8,
      loop: false,
      imageSrc: './img/king/DoorOutRight.png',
      onComplete: () => {
        player.entering = false;
        player.annimPlayed = false;
        player.lastDirection = 'Right';
        player.switchSprite('idleRight');
      }
    },
    // --------
    //  Hiding
    // --------
    hidingIdleLeft: {
      frameRate: 22,
      frameBuffer: 10,
      loop: true,
      imageSrc: './img/king/hiding/IdleLeft.png',
    },
    hidingIdleRight: {
      frameRate: 22,
      frameBuffer: 10,
      loop: true,
      imageSrc: './img/king/hiding/IdleRight.png',
    },
    hidingRunLeft: {
      frameRate: 14,
      frameBuffer: 8,
      loop: true,
      imageSrc: './img/king/hiding/RunLeft.png',
    },
    hidingRunRight: {
      frameRate: 14,
      frameBuffer: 8,
      loop: true,
      imageSrc: './img/king/hiding/RunRight.png',
    },
    hidingFallLeft: {
      frameRate: 1,
      frameBuffer: 8,
      loop: false,
      imageSrc: './img/king/hiding/FallLeft.png',
    },
    hidingFallRight: {
      frameRate: 1,
      frameBuffer: 8,
      loop: false,
      imageSrc: './img/king/hiding/FallRight.png',
    },
    hidingJumpLeft: {
      frameRate: 2,
      frameBuffer: 6,
      loop: false,
      imageSrc: './img/king/hiding/JumpLeft.png',
    },
    hidingJumpRight: {
      frameRate: 2,
      frameBuffer: 6,
      loop: false,
      imageSrc: './img/king/hiding/JumpRight.png',
    },
    hidingGroundLeft: {
      frameRate: 1,
      frameBuffer: 6,
      loop: false,
      imageSrc: './img/king/hiding/GroundLeft.png',
    },
    hidingGroundRight: {
      frameRate: 1,
      frameBuffer: 6,
      loop: false,
      imageSrc: './img/king/hiding/GroundRight.png',
    },
    hidingHitLeft: {
      frameRate: 2,
      frameBuffer: 6,
      loop: true,
      imageSrc: './img/king/hiding/HitLeft.png',
    },
    hidingHitRight: {
      frameRate: 2,
      frameBuffer: 6,
      loop: true,
      imageSrc: './img/king/hiding/HitRight.png',
    },
    // ----------
    //  Electric
    // ----------
    dashLeft: {
      frameRate: 6,
      frameBuffer: 4,
      loop: true,
      imageSrc: './img/king/electric/DashLeft.png',
    },
    dashRight: {
      frameRate: 6,
      frameBuffer: 4,
      loop: true,
      imageSrc: './img/king/electric/DashRight.png',
    },
    idleRightElectric: {
      imageSrc: './img/king/electric/IdleRight.png',
      frameRate: 11,
      frameBuffer: 8,
      loop: true,
    },
    idleLeftElectric: {
      imageSrc: './img/king/electric/IdleLeft.png',
      frameRate: 11,
      frameBuffer: 8,
      loop: true,
    },
    runRightElectric: {
      imageSrc: './img/king/electric/RunRight.png',
      frameRate: 8,
      frameBuffer: 4,
      loop: true,
    },
    runLeftElectric: {
      imageSrc: './img/king/electric/RunLeft.png',
      frameRate: 8,
      frameBuffer: 4,
      loop: true,
    },
    attackRightElectric: {
      imageSrc: './img/king/electric/AttackRight.png',
      frameRate: 3,
      frameBuffer: 8,
      loop: false,
    },
    attackLeftElectric: {
      imageSrc: './img/king/electric/AttackLeft.png',
      frameRate: 3,
      frameBuffer: 8,
      loop: false,
    },
    jumpRightElectric: {
      imageSrc: './img/king/electric/JumpRight.png',
      frameRate: 6,
      frameBuffer: 6,
      loop: true,
    },
    jumpLeftElectric: {
      imageSrc: './img/king/electric/JumpLeft.png',
      frameRate: 6,
      frameBuffer: 6,
      loop: true,
    },
    fallRightElectric: {
      imageSrc: './img/king/electric/FallRight.png',
      frameRate: 6,
      frameBuffer: 6,
      loop: true,
    },
    fallLeftElectric: {
      imageSrc: './img/king/electric/FallLeft.png',
      frameRate: 6,
      frameBuffer: 6,
      loop: true,
    },
    groundRightElectric: {
      imageSrc: './img/king/electric/GroundRight.png',
      frameRate: 6,
      frameBuffer: 6,
      loop: true,
    },
    groundLeftElectric: {
      imageSrc: './img/king/electric/GroundLeft.png',
      frameRate: 6,
      frameBuffer: 6,
      loop: true,
    },
    deadLeftElectric: {
      imageSrc: './img/king/electric/DeadLeft.png',
      frameRate: 4,
      frameBuffer: 30,
      loop: false,
    },
    deadRightElectric: {
      imageSrc: './img/king/electric/DeadRight.png',
      frameRate: 4,
      frameBuffer: 30,
      loop: false,
    },
    doorInLeftElectric: {
      imageSrc: './img/king/electric/DoorInLeft.png',
      frameRate: 8,
      frameBuffer: 8,
      loop: false,
      onComplete: () => {
        gsap.to(overlay, {
          opacity: 1,

          onComplete: () => {
            finishMenu();

            level += 1;
            if (level > Object.keys(levels).length) level = 1;

            if (level > userMaxLevel) {
              userMaxLevel = level;
              localStorage.setItem('maxLevel', userMaxLevel);
            }

            levels[level].init();

            player.switchSprite('doorOutRight');

            gsap.to(overlay, {
              opacity: 0,
            });
          },
        })
      },
    },
    doorInRightElectric: {
      imageSrc: './img/king/electric/DoorInRight.png',
      frameRate: 8,
      frameBuffer: 8,
      loop: false,
      onComplete: () => {
        gsap.to(overlay, {
          opacity: 1,

          onComplete: () => {
            finishMenu();

            level += 1;
            if (level > Object.keys(levels).length) level = 1;

            if (level > userMaxLevel) {
              userMaxLevel = level;
              localStorage.setItem('maxLevel', userMaxLevel);
            }

            levels[level].init();
    
            player.annimPlayed = true
            player.switchSprite('doorOutRight');

            gsap.to(overlay, {
              opacity: 0,
            });
          },
        })
      },
    },
  },
});

const playerRunParticules = new Particules ({
  position: {
    x: 80,
    y: 570,
  },
  offset: {
    x: 0,
    y: 34,
  },
  imageSrc: './img/king/particles/run-right.png',
  frameRate: 6,
  animations : {
    runLeft: {
      imageSrc: './img/king/particles/run-left.png',
      frameRate: 6,
      frameBuffer: 4,
    },
    runRight: {
      imageSrc: './img/king/particles/run-right.png',
      frameRate: 6,
      frameBuffer: 4,
    }
  }
});

const playerFallParticules = new Particules ({ 
  position: {
    x: 80,
    y: 570,
  },
  offset: {
    x: 0,
    y: 34,
  },
  imageSrc: './img/king/particles/fall.png',
  frameRate: 6,
  animations : {
    fall: {
      imageSrc: './img/king/particles/fall.png',
      frameRate: 6,
      frameBuffer: 10,
    }
  },
  followPlayer: false,
  once: true
});

const playerJumpParticules = new Particules ({
  position: {
    x: 80,
    y: 570,
  },
  offset: {
    x: 0,
    y: 34,
  },
  imageSrc: './img/king/particles/jump.png', 
  frameRate: 6,
  animations : {
    jump: {
      imageSrc: './img/king/particles/jump.png',
      frameRate: 6,
      frameBuffer: 6,
    }
  },
  followPlayer: false,
  once: true
});

const playerBoxBreakParticules = new Particules ({ 
  position: {
    x: 80,
    y: 570,
  },
  offset: {
    x: 0,
    y: 34,
  },
  imageSrc: './img/king/hiding/boxBreak.png',
  frameRate: 4,
  animations : {
    break: {
      imageSrc: './img/king/hiding/boxBreak.png',
      frameRate: 4,
      frameBuffer: 6,
    }
  },
  followPlayer: false,
  once: true
});

const dialogue = new Particules({
  position: {
    x: player.hitbox.position.x,
    y: player.hitbox.position.y
  },
  offset: {
    x: 30,
    y: -2,
  },
  imageSrc: './img/dialogues/hello.png',
  frameRate: 5,
  animations: {
    hello: {
      imageSrc: './img/dialogues/hello.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    hi: {
      imageSrc: './img/dialogues/hi.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    interrogation: {
      imageSrc: './img/dialogues/interrogation.png',
      frameRate: 8,
      frameBuffer: 10,
    },
    exclamation: {
      imageSrc: './img/dialogues/exclamation.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    dead: {
      imageSrc: './img/dialogues/dead.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    skull: {
      imageSrc: './img/dialogues/skull.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    no: {
      imageSrc: './img/dialogues/no.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    loser: {
      imageSrc: './img/dialogues/loser.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    no: {
      imageSrc: './img/dialogues/no.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    loser: {
      imageSrc: './img/dialogues/loser.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    angry: {
      imageSrc: './img/dialogues/angry.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    attack: {
      imageSrc: './img/dialogues/attack.png',
      frameRate: 5,
      frameBuffer: 12,
    },
    e: {
      imageSrc: './img/dialogues/e.png',
      frameRate: 8,
      frameBuffer: 10,
    },
  }
});