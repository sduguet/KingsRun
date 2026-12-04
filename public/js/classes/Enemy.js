class Enemy extends Sprite {
  constructor({
    position,
    timeLeft,
    timeRight,
    pause,
    type = '',
    hp = 3,
    speed = 0.5,
  }) {
    if (type === 'king') {
      super({
        imageSrc: './img/pig/king/RunLeft.png',
        frameRate: 6,
        frameBuffer: 8,
        scale: 1/3,
        loop: true
      });
    } else {
      super({
        imageSrc: './img/pig/RunLeft.png',
        frameRate: 6,
        frameBuffer: 8,
        scale: 0.5,
        loop: true
      });
    }
    this.position = position;
    this.spawnPosition = {
      x: position.x,
      y: position.y
    };
    this.timeLeft = timeLeft;
    this.timeRight = timeRight;
    this.pause = pause;
    this.cdTimeLeft = timeLeft;
    this.cdTimeRight = 0;
    this.cdPause = 0;
    this.lastMove;
    this.velocity = {
      x: 0,
      y: 0,
    };
    this.speed = speed;
    this.grounded = false;
    this.attackCd = 0;
    this.hp = hp;
    this.isDead = false;
    this.collisionBlocks = collisionBlocks;
    this.hitbox = {
      position: {
        x: this.position.x,
        y: this.position.y,
      },
      width: 10,
      height: 10,
    };
    this.vision = {
      position: {
        x: this.position.x,
        y: this.position.y,
      },
      width: 10,
      height: 10,
    };
    this.bumpX = 0;
    this.animations = {
      idleLeft: {
        imageSrc: './img/pig/IdleLeft.png',
        frameRate: 11,
        frameBuffer: 6,
        loop: true,
      },
      idleRight: {
        imageSrc: './img/pig/IdleRight.png',
        frameRate: 11,
        frameBuffer: 6,
        loop: true,
      },
      walkLeft: {
        imageSrc: './img/pig/RunLeft.png',
        frameRate: 6,
        frameBuffer: 8,
        loop: true,
      },
      walkRight: {
        imageSrc: './img/pig/RunRight.png',
        frameRate: 6,
        frameBuffer: 8,
        loop: true,
      },
      runLeft: {
        imageSrc: './img/pig/RunLeft.png',
        frameRate: 6,
        frameBuffer: 4,
        loop: true,
      },
      runRight: {
        imageSrc: './img/pig/RunRight.png',
        frameRate: 6,
        frameBuffer: 4,
        loop: true,
      },
      attackLeft: {
        imageSrc: './img/pig/AttackLeft.png',
        frameRate: 5,
        frameBuffer: 8,
        loop: false,
      },
      attackRight: {
        imageSrc: './img/pig/AttackRight.png',
        frameRate: 5,
        frameBuffer: 8,
        loop: false,
      },
      hitLeft: {
        imageSrc: './img/pig/HitLeft.png',
        frameRate: 2,
        frameBuffer: 6,
        loop: true,
      },
      hitRight: {
        imageSrc: './img/pig/HitRight.png',
        frameRate: 2,
        frameBuffer: 6,
        loop: true,
      },
      deadLeft: {
        imageSrc: './img/pig/DeadLeft.png',
        frameRate: 4,
        frameBuffer: 15,
        loop: false,
      },
      deadRight: {
        imageSrc: './img/pig/DeadRight.png',
        frameRate: 4,
        frameBuffer: 15,
        loop: false,
      },
      fallLeft: {
        imageSrc: './img/pig/FallLeft.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      fallRight: {
        imageSrc: './img/pig/FallRight.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      jumpLeft: {
        imageSrc: './img/pig/JumpLeft.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      jumpRight: {
        imageSrc: './img/pig/JumpRight.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      idleLeftKing: {
        imageSrc: './img/pig/king/IdleLeft.png',
        frameRate: 12,
        frameBuffer: 6,
        loop: true,
      },
      idleRightKing: {
        imageSrc: './img/pig/king/IdleRight.png',
        frameRate: 12,
        frameBuffer: 6,
        loop: true,
      },
      walkLeftKing: {
        imageSrc: './img/pig/king/RunLeft.png',
        frameRate: 6,
        frameBuffer: 8,
        loop: true,
      },
      walkRightKing: {
        imageSrc: './img/pig/king/RunRight.png',
        frameRate: 6,
        frameBuffer: 8,
        loop: true,
      },
      runLeftKing: {
        imageSrc: './img/pig/king/RunLeft.png',
        frameRate: 6,
        frameBuffer: 4,
        loop: true,
      },
      runRightKing: {
        imageSrc: './img/pig/king/RunRight.png',
        frameRate: 6,
        frameBuffer: 4,
        loop: true,
      },
      attackLeftKing: {
        imageSrc: './img/pig/king/AttackLeft.png',
        frameRate: 5,
        frameBuffer: 8,
        loop: false,
      },
      attackRightKing: {
        imageSrc: './img/pig/king/AttackRight.png',
        frameRate: 5,
        frameBuffer: 8,
        loop: false,
      },
      hitLeftKing: {
        imageSrc: './img/pig/king/HitLeft.png',
        frameRate: 2,
        frameBuffer: 6,
        loop: true,
      },
      hitRightKing: {
        imageSrc: './img/pig/king/HitRight.png',
        frameRate: 2,
        frameBuffer: 6,
        loop: true,
      },
      deadLeftKing: {
        imageSrc: './img/pig/king/DeadLeft.png',
        frameRate: 4,
        frameBuffer: 15,
        loop: false,
      },
      deadRightKing: {
        imageSrc: './img/pig/king/DeadRight.png',
        frameRate: 4,
        frameBuffer: 15,
        loop: false,
      },
      fallLeftKing: {
        imageSrc: './img/pig/king/FallLeft.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      fallRightKing: {
        imageSrc: './img/pig/king/FallRight.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      jumpLeftKing: {
        imageSrc: './img/pig/king/JumpLeft.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
      jumpRightKing: {
        imageSrc: './img/pig/king/JumpRight.png',
        frameRate: 1,
        frameBuffer: 15,
        loop: false,
      },
    };
    this.lastDirection = 'Right';

    for (let key in this.animations) {
      const image = new Image();
      image.src = this.animations[key].imageSrc;

      this.animations[key].image = image;
    }

    this.annimPlayed = false;
    this.canMove = true;
    this.isInVision = false;
    this.hadInVision = false;

    this.myDialogues = new Particules ({
      position: {
        x: 300,
        y: 300,
      },
      offset: {
        x: 0,
        y: -6,
      },
      imageSrc: './img/dialogues/exclamation.png', 
      frameRate: 5,
      animations : {
        exclamation: {
          imageSrc: './img/dialogues/exclamation.png',
          frameRate: 5,
          frameBuffer: 6,
        }
      },
      origin: this.position
    });
    this.type = type;
  }

  cd() {
    this.attackCd -= 1;

    this.cdTimeLeft -= 1;
    this.cdTimeRight -= 1;
    this.cdPause -= 1;
  }

  switchSprite(name) {
    if (this.image === this.animations[name].image || !this.loaded) return;

    this.currentFrame = 0;
    this.image = this.animations[name].image;
    this.frameBuffer = this.animations[name].frameBuffer;
    this.frameRate = this.animations[name].frameRate;
    this.currentAnimation = this.animations[name];
    this.loop = this.animations[name].loop;
  }

  checkForHorizontalCanvasCollision() {
    if (
      this.hitbox.position.x + this.hitbox.width + this.velocity.x >= 1280 ||
      this.hitbox.position.x + this.velocity.x <= 0
    ) {
      this.velocity.x = 0;
    }
  }


  update() {
    this.cd();
    this.updateFrames();
    this.updateHitbox();
    this.updateVision();

    this.myDialogues.update();

    /* Image */
    // c.fillStyle = 'rgba(0, 255, 0, 0.2)'
    // c.fillRect(this.position.x, this.position.y, this.width, this.height)

    /* Hitbox */
    // c.fillStyle = 'rgba(0, 0, 255, 0.4)';
    // c.fillRect(
    //   this.hitbox.position.x,
    //   this.hitbox.position.y,
    //   this.hitbox.width,
    //   this.hitbox.height
    // );
      
    /* Vision */
    // c.fillStyle = 'rgba(255, 64, 126, 0.4)';
    // c.fillRect(
    //   this.vision.position.x,
    //   this.vision.position.y,
    //   this.vision.width,
    //   this.vision.height
    // );

    if (!this.isDead && !player.isDead && !player.entering) {
      // Si le joueur est dans le champs de vision
      if (collisionDetected(this.vision, player.hitbox) && (!player.hiding || player.isMoving)) {
        if (!this.hadInVision) {
          this.myDialogues.active = true;
          this.myDialogues.currentFrame = 0;
          this.myDialogues.switchSprite('exclamation');
          
          setTimeout(() => {
            this.myDialogues.active = false;
            this.myDialogues.beingPlayed = false;      
          }, 450);
        }
        this.isInVision = true;
        this.hadInVision = true;
        this.track();
        
      } else {
        this.canMove = true;
        if (this.hadInVision) {
          this.velocity.x = 0;
          if (!this.annimPlayed) {
            if(this.type === 'king') this.switchSprite(`idle${this.lastDirection}King`);
            else this.switchSprite(`idle${this.lastDirection}`);
          }
        } 
        this.isInVision = false;
        this.hadInVision = false;
      }
  
      // S'il touche le joueur et qu'il le voit
      if (collisionDetected(this.hitbox, player.hitbox) && this.isInVision) {
        this.velocity.x = 0;  
        this.attack();
      }
  
      if (this.canMove) this.move();
    } else {
      this.velocity.x = 0;
    }
    
    this.draw();
  
    this.grounded = false;
    this.position.x += this.velocity.x;

    if (this.bumpX !== 0) this.position.x += this.bumpX;
    if (this.bumpX < 0) this.bumpX += 1;
    else if (this.bumpX > 0) this.bumpX -= 1;

    if (!this.annimPlayed && !this.isDead) {
      /*if (this.velocity.y > 0) this.switchSprite(`fall${this.lastDirection}`);
      else */if (this.velocity.y < 0) {
        if(this.type === 'king') this.switchSprite(`jump${this.lastDirection}King`);
        else this.switchSprite(`jump${this.lastDirection}`);
      }
    }

    this.updateHitbox();
    this.checkForHorizontalCollisions();
    this.applyGravity();
    this.updateHitbox();
    this.checkForVerticalCollisions();
  }

  move() {
    switch (true) {
      case this.cdTimeLeft > 0:
        this.velocity.x = -this.speed;
        if (!this.annimPlayed) {
          if(this.type === 'king') this.switchSprite('walkLeftKing');
          else this.switchSprite('walkLeft');
        }
        this.lastDirection = 'Left';

        this.lastMove = 'move';
        break;

      case this.cdTimeRight > 0:
        this.velocity.x = this.speed;
        if (!this.annimPlayed) {
          if(this.type === 'king') this.switchSprite('walkRightKing');
          else this.switchSprite('walkRight');
        }
        this.lastDirection = 'Right';

        this.lastMove = 'move';
        break;

      case  this.cdPause > 0:
        this.velocity.x = 0;
        if (!this.annimPlayed) {
          if(this.type === 'king') this.switchSprite(`idle${this.lastDirection}King`);
          else this.switchSprite(`idle${this.lastDirection}`);
        }
  
        this.lastMove = 'pause';
        break;
      
      default:
        if (this.lastMove === 'move') {
          this.cdPause = this.pause;
          this.lastMove = '';
        } else {
          if (this.lastMove === 'pause') {
            if (this.lastDirection === 'Left') this.cdTimeRight = this.timeRight;
            else this.cdTimeLeft = this.timeLeft;
          }
        }
        break;
    }
  }

  jump() {
    if(this.isDead) return;

    this.velocity.y = -4;
    this.grounded = false;
  }

  attack() {
    if (this.attackCd > 0 || this.isDead || player.isDashing) return;

    player.hit(1);
    
    if(this.type === 'king') this.switchSprite(`attack${this.lastDirection}King`);
    else this.switchSprite(`attack${this.lastDirection}`);

    this.annimPlayed = true;
    setTimeout(() => {
      this.annimPlayed = false;      
    }, 300);

    // CD
    this.attackCd = 80;
  }

  dead() {
    this.isDead = true;
    
    setTimeout(() => {
      this.annimPlayed = true;

      if(this.type === 'king') {
        this.switchSprite(`dead${this.lastDirection}King`);

        items.forEach(item => {
          if (item.nature === 'key') {
            item.position.x = this.position.x + 12;
            item.position.y = this.position.y - 4;
            item.hitbox.position.x = this.position.x + 20;
            item.hitbox.position.y = this.position.y - 1;
          }
        })
      } 
      else this.switchSprite(`dead${this.lastDirection}`);
    }, 280);
  }
  
  respawn() {
    this.isDead = false;
    this.annimPlayed = false;
    this.hp = 3;
    this.cdPause = 0;
    this.cdTimeRight = 0;
    this.cdTimeLeft = this.timeLeft;

    this.position.x = this.spawnPosition.x;
    this.position.y = this.spawnPosition.y;
  }

  updateHitbox() {
    if (this.type === 'king') {      
      this.hitbox = {
        position: {
          x: this.position.x + 12,
          y: this.position.y + 9,
        },
        width: 26,
        height: 27,
      };
    } else {
      this.hitbox = {
        position: {
          x: this.position.x + 6,
          y: this.position.y + 9,
        },
        width: 22,
        height: 18,
      };
    }
  }

  updateVision() {
    let offsetX;

    if (this.type === 'king') {
      offsetX = 20;
      if (this.lastDirection === 'Left') offsetX = -90;
  
      this.vision = {
        position: {
          x: this.position.x + 6 + offsetX,
          y: this.position.y + 1 - (18 * 1.5),
        },
        width: 110,
        height: 18 * 4,
      };
    } else {
      offsetX = 11;
      if (this.lastDirection === 'Left') offsetX = -79;
  
      this.vision = {
        position: {
          x: this.position.x + 6 + offsetX,
          y: this.position.y + 9 - (18 * 1.5),
        },
        width: 90,
        height: 18 * 3,
      };
    }
  }

  checkForHorizontalCollisions() {
    for (let i = 0; i < this.collisionBlocks.length; i += 1) {
      const collisionBlock = this.collisionBlocks[i];

      if (
        collision({
          object1: this.hitbox,
          object2: collisionBlock,
        })
      ) {
        if (this.velocity.x > 0) {
          const offset = this.hitbox.position.x - this.position.x + this.hitbox.width;
          
          this.velocity.x = 0;
          this.position.x = collisionBlock.position.x - offset - 0.01;

          if (collisionBlock.nature == 'spike') {
            this.hit(1);
            this.bumpX = -5;
            this.velocity.y = -4;
          }

          if (this.isInVision) this.jump();

          break;
        }

        if (this.velocity.x < 0) {
          const offset = this.hitbox.position.x - this.position.x;
          
          this.velocity.x = 0;
          this.position.x = collisionBlock.position.x + collisionBlock.width - offset + 0.01;

          if (collisionBlock.nature == 'spike') {
            this.hit(1);
            this.bumpX = 5;
            this.velocity.y = -4;
          }

          if (this.isInVision) this.jump();

          break;
        }
      }
    }
  }

  applyGravity() {
    this.velocity.y += gravity;
    this.position.y += this.velocity.y;
  }

  hit(dps, comeFrom) {
    if (this.isDead) return;
    if (comeFrom === 'player') {
      if (player.hitbox.position.x > this.hitbox.position.x) this.bumpX = -3.5;
      else this.bumpX = 3.5; 

      this.velocity.y = -2;
    }

    this.nbHits += 1;
    this.hp -= dps;
    this.attackCd = 15;

    this.annimPlayed = true;
    if(this.type === 'king') this.switchSprite(`hit${this.lastDirection}King`);
    else this.switchSprite(`hit${this.lastDirection}`);

    if (this.hp <= 0) {
      this.dead();
    } else {      
      setTimeout(() => {
        this.annimPlayed = false;

        if (!this.isDead) {
          if (this.velocity.x !== 0) {
            if(this.type === 'king') this.switchSprite(`walk${this.lastDirection}King`);
            else this.switchSprite(`walk${this.lastDirection}`);
          } else {
            if(this.type === 'king') this.switchSprite(`idle${this.lastDirection}King`);
            else this.switchSprite(`idle${this.lastDirection}`);
          } 
        }
      }, 300);
    }
  }

  checkForVerticalCollisions() {
    for (let i = 0; i < this.collisionBlocks.length; i += 1) {
      const collisionBlock = this.collisionBlocks[i];

      if (
        collision({
          object1: this.hitbox,
          object2: collisionBlock,
        })
      ) {
        if (this.velocity.y > 0) {
          const offset = this.hitbox.position.y - this.position.y + this.hitbox.height;
          
          if (this.velocity.y > 12) {
            this.hit(1);
            
            // Particules
            /*
            this.fallParticules(collisionBlock.position.y - offset - 0.01);
            setTimeout(() => {
              this.annimPlayed = false;
            }, 250);
            */
          }
          if (this.velocity.y > 7 && !this.annimPlayed) {
            if (!this.isDead) {
              //this.switchSprite(`ground${this.lastDirection}`);
              this.annimPlayed = true;
            }

            // Particules
            /*
            this.fallParticules(collisionBlock.position.y - offset - 0.01);
            setTimeout(() => {
              this.annimPlayed = false;
            }, 250);
            */
          }
          
          this.velocity.y = 0;
          this.grounded = true;
          this.canAttackInAir = true;
          this.position.y = collisionBlock.position.y - offset - 0.01;

          if (collisionBlock.nature === 'spike' && !this.isDead) {
            this.velocity.y = -4;
            this.hit(1);
          }
          break
        }

        if (this.velocity.y < 0) {
          const offset = this.hitbox.position.y - this.position.y;

          this.velocity.y = 0;
          this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;

          if (collisionBlock.nature == 'spike') {
            this.hit(1);
          }
          break
        }
      }
    }
  }
  
  fallParticules(playerY) {
    playerFallParticules.timer = 50;
    playerFallParticules.currentFrame = 0;
    if (this.lastDirection === 'Right') playerFallParticules.offset.x = -5;
    else playerFallParticules.offset.x = 5;
    playerFallParticules.position.x = player.position.x + playerFallParticules.offset.x;
    playerFallParticules.position.y = playerY + this.hitbox.height + 8;
    playerFallParticules.switchSprite('fall');
  }

  jumpParticules(playerY) {
    playerJumpParticules.timer = 30;
    playerJumpParticules.currentFrame = 0;

    if (this.lastDirection === 'Right') playerJumpParticules.offset.x = 16;
    else playerJumpParticules.offset.x = 20;

    playerJumpParticules.position.x = player.position.x + playerJumpParticules.offset.x;
    playerJumpParticules.position.y = playerY + this.hitbox.height + 8;

    playerJumpParticules.switchSprite('jump');
  }

  track() {
    this.canMove = false;

    if (this.lastDirection === 'Left') this.velocity.x = -(3 * this.speed);
    else this.velocity.x = 3 * this.speed;

    if (!this.annimPlayed) {
      if(this.type === 'king') this.switchSprite(`run${this.lastDirection}King`);
      else this.switchSprite(`run${this.lastDirection}`);
    }
  }
}
