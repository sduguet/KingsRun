class Player extends Sprite {
  constructor({
    position,
    collisionBlocks,
    imageSrc,
    frameRate,
    scale = 0.5,
    animations,
    loop
  }) {
    super({ imageSrc, frameRate, scale, loop });

    this.position = position;
    this.previousPosition = position;
    this.velocity = {
      x: 0,
      y: 1,
    };
    this.speed = 2;
    this.grounded = false;
    this.attackCd = 0;
    this.hp = 3;
    this.nbHits = 0;
    this.totalNbHits = 0;
    this.isDead = false;
    this.nbDeaths = 0;
    this.totalNbDeaths = 0;
    this.score = 0;
    this.totalScore = 0;
    this.keys = 0;
    this.canAttackInAir = true;
    this.entering = false;
    this.collisionBlocks = collisionBlocks;
    this.hitbox = {
      position: {
        x: this.position.x,
        y: this.position.y,
      },
      width: 10,
      height: 10,
    };
    this.bumpX = 0;
    this.animations = animations;
    this.lastDirection = 'Right';
    this.attackHitbox = {
      position: {
        x: this.position.x,
        y: this.position.y,
      },
      width: 10,
      height: 10,
    };
    this.isAttacking = false;
    this.newAttack = false;

    for (let key in this.animations) {
      const image = new Image();
      image.src = this.animations[key].imageSrc;

      this.animations[key].image = image;
    }

    this.camerabox = {
      position: {
        x: this.position.x,
        y: this.position.y,
      },
      width: 200,
      height: 80,
    };

    this.annimPlayed = false;
    this.hiding = false;
    this.useCd = 0;
    this.isMoving = false;
    this.isForwarding = false;
    this.electricHammer = false;
    this.noGravity = false;
    this.isDashing = false;
  }

  cd() {
    this.attackCd -= 1;
    this.useCd -= 1;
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

  updateCamerabox() {
    this.camerabox = {
      position: {
        x: this.position.x - 50,
        y: this.position.y,
      },
      width: 200,
      height: 80,
    };
  }

  checkForHorizontalCanvasCollision() {
    if (
      this.hitbox.position.x + this.hitbox.width + this.velocity.x >= 1280 ||
      this.hitbox.position.x + this.velocity.x <= 0
    ) {
      this.velocity.x = 0;
    }
  }

  shouldPanCameraToTheLeft({ canvas, camera }) {
    const cameraboxRightSide = this.camerabox.position.x + this.camerabox.width;
    const scaledDownCanvasWidth = canvas.width / 3.1;

    if (cameraboxRightSide >= 1280 - 110) return;

    if (cameraboxRightSide >= scaledDownCanvasWidth + Math.abs(camera.position.x)) {
      camera.position.x -= this.velocity.x + this.bumpX;
    }
  }

  shouldPanCameraToTheRight({ canvas, camera }) {
    if (this.camerabox.position.x <= 110) return;

    if (this.camerabox.position.x <= Math.abs(camera.position.x) + 100) {
      camera.position.x -= this.velocity.x + this.bumpX;
    }
  }

  shouldPanCameraDown({ canvas, camera }) {
    if (this.camerabox.position.y <= 110) return;

    if (this.camerabox.position.y - 100 <= Math.abs(camera.position.y)) {
      camera.position.y -= this.velocity.y;
    }
  }

  shouldPanCameraUp({ canvas, camera }) {
    const scaledCanvasHeight = canvas.height / 8;

    if (
      this.camerabox.position.y + this.camerabox.height >=
      Math.abs(camera.position.y) + scaledCanvasHeight + 150
    ) {
      camera.position.y -= this.velocity.y;
    }
  }

  update() {
    if (inMenu) {
      keys.right.pressed = false;
      keys.left.pressed = false;
      keys.jump.pressed = false;
    }

    this.previousPosition = {
      x: this.position.x,
      y: this.position.y,
    }

    this.cd();
    this.updateFrames();
    this.updateHitbox();

    this.updateCamerabox();
    /* Camera */
    // c.fillStyle = 'rgba(0, 0, 255, 0.2)';
    // c.fillRect(
    //   this.camerabox.position.x,
    //   this.camerabox.position.y,
    //   this.camerabox.width,
    //   this.camerabox.height
    // );

    /* Image */
    // c.fillStyle = 'rgba(0, 255, 0, 0.2)';
    // c.fillRect(this.position.x, this.position.y, this.width, this.height);

    /* Hitbox */
    // c.fillStyle = 'rgba(0, 0, 255, 0.4)';
    // c.fillRect(
    //   this.hitbox.position.x,
    //   this.hitbox.position.y,
    //   this.hitbox.width,
    //   this.hitbox.height
    // );

    /* AttackHitbox */
    // c.fillStyle = 'rgba(0, 255, 64, 0.4)';
    // c.fillRect(
    //   this.attackHitbox.position.x,
    //   this.attackHitbox.position.y,
    //   this.attackHitbox.width,
    //   this.attackHitbox.height
    // );
    this.updateAttackHitbox();

    enemies.forEach(enemy => {
      if (
        !enemy.isDead &&
        collisionDetected(this.attackHitbox, enemy.hitbox) &&
        this.newAttack && this.isAttacking
      ) {
        this.newAttack = false;
        enemy.hit(1, 'player');
      }
    });    

    this.move();
    this.draw();
  
    this.grounded = false;
    this.isMoving = false;
    this.isForwarding = false;
    if (this.velocity.x != 0) {
      this.isForwarding = true;
      this.isMoving = true;
    }
    this.position.x += this.velocity.x;
    if (this.bumpX !== 0) this.position.x += this.bumpX;

    if (this.bumpX < 0) this.bumpX += 1;
    else if (this.bumpX > 0) this.bumpX -= 1;

    if (!this.annimPlayed && !this.isDead && !this.entering) {
      if (this.velocity.y > 0) {
        if (this.hiding) this.switchSprite(`hidingFall${this.lastDirection}`);
        else if (this.electricHammer) this.switchSprite(`fall${this.lastDirection}Electric`);
        else this.switchSprite(`fall${this.lastDirection}`);
      } else if (this.velocity.y < 0) {
        if (this.hiding) this.switchSprite(`hidingJump${this.lastDirection}`);
        else if (this.electricHammer) this.switchSprite(`jump${this.lastDirection}Electric`);
        else this.switchSprite(`jump${this.lastDirection}`);
      }
    }

    this.updateHitbox();
    this.checkForHorizontalCollisions();
    this.checkForHorizontalItemCollisions();
    this.applyGravity();
    this.updateHitbox();
    this.checkForVerticalCollisions();
    this.checkForVerticalItemCollisions();
    if (this.velocity.y != 0) this.isMoving = true;

    this.collectItem();
  }

  move() {
    this.velocity.x = 0;
    playerRunParticules.active = false;
    
    if(this.isDead || this.entering) return;

    if (keys.right.pressed && !keys.left.pressed) {
      // Animation
      if (!this.annimPlayed && this.velocity.y === 0) {
        if (this.hiding) this.switchSprite('hidingRunRight');
        else if (this.electricHammer) this.switchSprite('runRightElectric');
        else this.switchSprite('runRight');

        playerRunParticules.active = true;
        if (this.hiding) playerRunParticules.offset.x = 16;
        else playerRunParticules.offset.x = 18;

        playerRunParticules.switchSprite('runRight');
      }

      this.velocity.x = this.speed;
      if (this.hiding) this.velocity.x /= 1.5;

      this.lastDirection = 'Right';

      // Déplacer la caméra sur la droite si besoin
      this.shouldPanCameraToTheLeft({ canvas, camera })
      return;
    }
    
    if (keys.left.pressed && !keys.right.pressed) {
      if (!this.annimPlayed && this.velocity.y === 0) {
        if (this.hiding) this.switchSprite('hidingRunLeft');
        else if (this.electricHammer) this.switchSprite('runLeftElectric');
        else this.switchSprite('runLeft');

        playerRunParticules.active = true;
        if (this.hiding) playerRunParticules.offset.x = 50;
        else playerRunParticules.offset.x = 48;

        playerRunParticules.switchSprite('runLeft');
      } else {
        playerRunParticules.active = false;
      }

      this.velocity.x = -this.speed;
      if (this.hiding) this.velocity.x /= 1.5;

      this.lastDirection = 'Left';

      // Déplacer la caméra sur la gauche si besoin
      this.shouldPanCameraToTheRight({ canvas, camera })
      return;
    }

    playerRunParticules.active = false;

    if (!this.annimPlayed && this.velocity.y === 0) {

      if (this.hiding) this.switchSprite(`hidingIdle${this.lastDirection}`);
      else if (this.electricHammer) this.switchSprite(`idle${this.lastDirection}Electric`);
      else this.switchSprite(`idle${this.lastDirection}`);
    }
  }

  jump() {
    if(this.isDead || this.entering) return;

    if (this.hiding) this.velocity.y = -5.5;
    else this.velocity.y = -7;
    this.grounded = false;
  }

  attack() {
    if (
      this.attackCd > 0 ||
      this.isDead ||
      this.entering ||
      this.hiding
    ) return;

    this.newAttack = true;
    this.isAttacking = true;
    setTimeout(() => {
      this.isAttacking = false;
    }, 200);

    // Jump si on est dans les airs
    if(!this.grounded) {
      if (!this.canAttackInAir) return;
      
      if(!(this.electricHammer && this.isForwarding)) {
        this.jump();
      } else {
        if (this.lastDirection === 'Left') this.bumpX -= 11;
        else this.bumpX += 11;

        this.noGravity = true;
        setTimeout(() => {
          this.noGravity = false;
          this.velocity.y = 0;
        }, 170);
      }

      this.canAttackInAir = false;
    }

    // Animation
    if (!this.annimPlayed) {
      let cdAnnimAttack = 0;

      if(
        this.electricHammer &&
        !this.grounded &&
        this.isForwarding
      ) {
        this.switchSprite(`dash${this.lastDirection}`);
        cdAnnimAttack = 300;
        this.isDashing = true;
      } else {
        if (this.electricHammer) this.switchSprite(`attack${this.lastDirection}Electric`);
        else this.switchSprite(`attack${this.lastDirection}`);
        cdAnnimAttack = 250;
      }

      this.annimPlayed = true;

      setTimeout(() => {
        this.annimPlayed = false;
        this.isDashing = false;
      }, cdAnnimAttack);
    }

    // Dialogue
    if ($random(1, 4) === 1) {
      dialogue.active = true;
      dialogue.offset.x = 16;
      dialogue.switchSprite('attack');

      setTimeout(() => {
        dialogue.active = false;
      }, 1000);
    }

    // CD
    this.attackCd = 30;
  }

  dead() {
    this.isDead = true;
    this.nbDeaths += 1;

    setTimeout(() => {
      this.annimPlayed = true;
      if (this.electricHammer) this.switchSprite(`dead${this.lastDirection}Electric`);
      else this.switchSprite(`dead${this.lastDirection}`);

      setTimeout(() => {
        dialogue.active = true;
        dialogue.offset.y = 9;
        let dialogueOffsetX = 0
        if (this.lastDirection === 'Left') {
          dialogueOffsetX = 20;
        }

        const rand = $random(1, 4);
        switch (rand) {
          case 1:
            dialogue.offset.x = 6 + dialogueOffsetX;
            dialogue.switchSprite('dead');
            break;

          case 2:
            dialogue.offset.x = 16 + dialogueOffsetX;
            dialogue.switchSprite('skull');
            break;

          case 3:
            dialogue.offset.x = 5 + dialogueOffsetX;
            dialogue.switchSprite('loser');
            break;

          case 4:
            dialogue.offset.x = 15 + dialogueOffsetX;
            dialogue.switchSprite('angry');
            break;
        }

        setTimeout(() => {
          dialogue.offset.y = -2;
          dialogue.active = false;
        }, 1000);
      }, 1200);    
      
      setTimeout(() => {
        this.lastDirection = 'Right';
        this.respawn();
      }, 2200);
    }, 280);
  }

  respawn() {
    items.forEach(item => {
      if (item.nature === 'heart') {
        item.hitbox.position.x = item.oldposition.x;
        item.hitbox.position.y = item.oldposition.y;
        item.isCaptured = false;
      } else if (item.nature === 'box') {        
        item.isCaptured = false;
        item.switchSprite('idleLeft');
        item.position.x = item.spawnPosition.x;
        item.position.y = item.spawnPosition.y;
      }
    });

    this.position.x = spawn.player.x;
    this.position.y = spawn.player.y;
    camera.position.x = spawn.camera.x;
    camera.position.y = spawn.camera.y;
    this.updateHitbox();
    
    this.hp = 3;
    this.updateHp();

    this.annimPlayed = false;
    this.isDead = false;

    enemies.forEach(enemy => {
      enemy.respawn();
    });
  }

  updateHitbox() {
    if (this.hiding) {
      this.hitbox = {
        position: {
          x: this.position.x + 30,
          y: this.position.y + 27,
        },
        width: 18.5,
        height: 17,
      };
    } else if(this.isDashing) {
      this.hitbox = {
        position: {
          x: this.position.x + 30,
          y: this.position.y + 18,
        },
        width: 18,
        height: 18,
      };
    } else {
      this.hitbox = {
        position: {
          x: this.position.x + 30,
          y: this.position.y + 18,
        },
        width: 18,
        height: 26,
      };
    }
  }

  updateAttackHitbox() {
    let offsetAttackHitboxX = 0;
    let offsetAttackHitboxY = 0;
    if (this.lastDirection === 'Left') offsetAttackHitboxX = -26;

    let attackWidth = 0;
    let attackHeight = 0;
    if (this.isAttacking) {
      if (this.isDashing) {
        attackWidth = 55;
        attackHeight = 30;

        offsetAttackHitboxY = 10;
      } else {
        attackWidth = 45;
        attackHeight = 54;
      }
    }

    this.attackHitbox = {
      position: {
        x: this.position.x + 30 + offsetAttackHitboxX,
        y: this.position.y + 4 + offsetAttackHitboxY,
      },
      width: attackWidth,
      height: attackHeight,
    };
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
          //this.position.x = collisionBlock.position.x - offset - 0.01;
          this.position.x = this.previousPosition.x;

          if (collisionBlock.nature == 'spike' && !this.hiding) {
            this.hit(1, 'spike');
            this.bumpX = -5;
            this.velocity.y = -4;
          }
          break;
        }

        if (this.velocity.x < 0) {
          const offset = this.hitbox.position.x - this.position.x;
          
          this.velocity.x = 0;
          //this.position.x = collisionBlock.position.x + collisionBlock.width - offset + 0.01;
          this.position.x = this.previousPosition.x;

          if (collisionBlock.nature == 'spike' && !this.hiding) {
            this.hit(1, 'spike');
            this.bumpX = 5;
            this.velocity.y = -4;
          }
          break;
        }
      }
    }
  }

  checkForHorizontalItemCollisions() {
    for (let i = 0; i < itemsCollision.length; i += 1) {
      if(!itemsCollision[i].isCaptured) {
        const itemCollisionBlock = itemsCollision[i].collision;
  
        if (
          collision({
            object1: this.hitbox,
            object2: itemCollisionBlock,
          })
        ) {
          if (this.velocity.x > 0) {
            const offset = this.hitbox.position.x - this.position.x + this.hitbox.width;
            
            this.velocity.x = 0;
            this.position.x = itemCollisionBlock.position.x - offset - 0.01;
            break;
          }
  
          if (this.velocity.x < 0) {
            const offset = this.hitbox.position.x - this.position.x;
            
            this.velocity.x = 0;
            this.position.x = itemCollisionBlock.position.x + itemCollisionBlock.width - offset + 0.01;
            break;
          }
        }
      }
    }
  }

  applyGravity() {
    if(this.noGravity) return;

    this.velocity.y += gravity;
    this.position.y += this.velocity.y;
  }

  hit(dps, comeFrom) {
    this.nbHits += 1;
    this.hp -= dps;
    this.updateHp();

    if (comeFrom !== 'spike') this.attackCd = 30;

    this.annimPlayed = true;
    
    if (this.hiding) {
      this.boxBreak(this.position.y - 33);
      this.jump();

      // Box respawn
      const box = this.hiding;
      setTimeout(() => {
        box.isCaptured = false;
        box.switchSprite('idleLeft');
        box.position.x = box.spawnPosition.x;
        box.position.y = box.spawnPosition.y;
      }, 3000);      

      this.hiding = false;
    }

    this.switchSprite(`hit${this.lastDirection}`);

    if (this.hp <= 0) {
      this.dead();
    } else {
      setTimeout(() => {
        this.annimPlayed = false;
      }, 330);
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
        if (this.velocity.y < 0) {
          const offset = this.hitbox.position.y - this.position.y;

          this.velocity.y = 0;
          //this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;
          this.position.y = this.previousPosition.y;

          if (collisionBlock.nature === 'spike' && !this.hiding) this.hit(1, 'spike');
          break;
        }

        if (this.velocity.y > 0) {
          if (
            collision({
              object1: {
                position: {
                  x: this.hitbox.position.x,
                  y: this.hitbox.position.y + this.hitbox.height - 1
                },
                width: this.hitbox.width,
                height: 1,
              },
              object2: collisionBlock,
            })
            &&
            collisionBlock.position.y - this.hitbox.position.y > 0
          ) {
            const offset = this.hitbox.position.y - this.position.y + this.hitbox.height;
            let alreadyTakeDmg = false;

            if (this.velocity.y > 12) {
              this.attackCd = 20;
              this.hit(1);
              alreadyTakeDmg = true;
              this.velocity.y = 0;
              
              // Particules
              this.fallParticules(collisionBlock.position.y - offset - 0.01);
              setTimeout(() => {
                this.annimPlayed = false;
              }, 250);
            }
            if (this.velocity.y > 7 && !this.annimPlayed) {
              if (!this.isDead) {
                this.attackCd = 20;
  
                if (this.hiding) this.switchSprite(`hidingGround${this.lastDirection}`);
                else if (this.electricHammer) this.switchSprite(`ground${this.lastDirection}Electric`);
                else this.switchSprite(`ground${this.lastDirection}`);
  
                this.annimPlayed = true;

                if (
                  collisionBlock.nature === 'spike' &&
                  this.hiding &&
                  !alreadyTakeDmg
                ) {
                  this.hit(1, 'spike');
                  alreadyTakeDmg = true;
                }
              }
  
              // Particules
              this.fallParticules(collisionBlock.position.y - offset - 0.01);
              setTimeout(() => {
                this.annimPlayed = false;
              }, 250);
            }
            
            if (!alreadyTakeDmg) this.velocity.y = 0;
            this.grounded = true;
            this.canAttackInAir = true;
            this.position.y = collisionBlock.position.y - offset - 0.01;
            // this.position.y = this.previousPosition.y;
  
            if (
              collisionBlock.nature === 'spike' &&
              !this.isDead &&
              !this.hiding &&
              !alreadyTakeDmg
            ) {
              this.velocity.y = -4;
              this.hit(1, 'spike');
            }
            break;
          } else {
            // Stuck
            this.velocity.x = 0;
          }         
        }
      }
    }
  }

  checkForVerticalItemCollisions() {
    for (let i = 0; i < itemsCollision.length; i += 1) {
      if(!itemsCollision[i].isCaptured) {
        const itemCollisionBlock = itemsCollision[i].collision;
        
        if (
          collision({
            object1: this.hitbox,
            object2: itemCollisionBlock,
          })
        ) {
          if (this.velocity.y > 0) {
            const offset = this.hitbox.position.y - this.position.y + this.hitbox.height;
            
            if (this.velocity.y > 12) {
              this.attackCd = 20;
              this.hit(1);
              
              // Particules
              this.fallParticules(itemCollisionBlock.position.y - offset - 0.01);
              setTimeout(() => {
                this.annimPlayed = false;
              }, 250);
            }
            if (this.velocity.y > 7 && !this.annimPlayed) {
              if (!this.isDead) {
                this.attackCd = 20;
  
                if (this.hiding) this.switchSprite(`hidingGround${this.lastDirection}`);
                else if (this.electricHammer) this.switchSprite(`ground${this.lastDirection}Electric`);
                else this.switchSprite(`ground${this.lastDirection}`);
  
                this.annimPlayed = true;
              }
  
              // Particules
              this.fallParticules(itemCollisionBlock.position.y - offset - 0.01);
              setTimeout(() => {
                this.annimPlayed = false;
              }, 250);
            }
            
            this.velocity.y = 0;
            this.grounded = true;
            this.canAttackInAir = true;
            this.position.y = itemCollisionBlock.position.y - offset - 0.01;
            break;
          }
  
          if (this.velocity.y < 0) {
            const offset = this.hitbox.position.y - this.position.y;
  
            this.velocity.y = 0;
            this.position.y = itemCollisionBlock.position.y + itemCollisionBlock.height - offset + 0.01;
            break;
          }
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
    if (this.hiding) playerFallParticules.position.y = playerY + this.hitbox.height + 17;
    else playerFallParticules.position.y = playerY + this.hitbox.height + 8;

    playerFallParticules.switchSprite('fall');
  }

  jumpParticules(playerY) {
    playerJumpParticules.timer = 30;
    playerJumpParticules.currentFrame = 0;

    if (this.lastDirection === 'Right') playerJumpParticules.offset.x = 16;
    else playerJumpParticules.offset.x = 20;

    playerJumpParticules.position.x = player.position.x + playerJumpParticules.offset.x;
    if (this.hiding) playerJumpParticules.position.y = playerY + this.hitbox.height + 17;
    else playerJumpParticules.position.y = playerY + this.hitbox.height + 8;

    playerJumpParticules.switchSprite('jump');
  }

  boxBreak(playerY) {
    playerBoxBreakParticules.timer = 20;
    playerBoxBreakParticules.currentFrame = 0;

    if (this.lastDirection === 'Right') playerBoxBreakParticules.offset.x = 0;
    else playerBoxBreakParticules.offset.x = 0;

    playerBoxBreakParticules.position.x = player.position.x + playerBoxBreakParticules.offset.x;
    if (this.hiding) playerBoxBreakParticules.position.y = playerY + this.hitbox.height + 17;
    else playerBoxBreakParticules.position.y = playerY + this.hitbox.height + 8;

    playerBoxBreakParticules.switchSprite('break');
  }

  updateHp() {
    if (this.hp > 3) this.hp = 3;
    else
    if (this.hp < 0) this.hp = 0; 

    if (healthBar.classList.length > 0) healthBar.classList.remove(healthBar.classList[0]);
    healthBar.classList.add(`healthBar--${this.hp}`);
  }

  collectItem() {
    items.forEach(item => {
      if (
        collision({
          object1: this.hitbox,
          object2: item.hitbox,
        })
      ) {
        switch (item.nature) {
          case 'heart':
            if (this.hp < 3) {
              this.hp += 1;
              this.updateHp();
  
              item.isCaptured = true;
            }
            break;

          case 'diamond':
            this.score += 1;
            this.updateScore();
 
            item.isCaptured = true;
            break;

          case 'key':
            this.keys += 1;
            this.updateKey();
 
            item.isCaptured = true;
            break;

          case 'chest':
            if (this.keys === 0) {
              // Dialogue "??"
              if (!dialogue.beingPlayed && !item.opened) {
                dialogue.active = true;
                dialogue.beingPlayed = true;
                dialogue.currentFrame = 0;
                dialogue.offset.x = 24;
                dialogue.switchSprite('interrogation');
  
                setTimeout(() => {
                  dialogue.active = false;
                  dialogue.beingPlayed = false;
                }, 900);
              } else if (item.reOpenable && keys.use.pressed) {
                chronoActive = false;
                inMenu = true;

                const popupMessage = document.querySelector('.popup-message');
                popupMessage.classList.remove('hide');
                popupMessage.querySelector('.message').style.backgroundImage = `url(./img/messages/${item.message}.png)`;
              }
            } else {
              if (!item.opened) {
                // Dialogue "E"
                if (!dialogue.beingPlayed) {
                  dialogue.active = true;
                  dialogue.beingPlayed = true;
                  dialogue.currentFrame = 0;
                  dialogue.offset.x = 24;
                  dialogue.switchSprite('e');
  
                  setTimeout(() => {
                    dialogue.active = false;
                    dialogue.beingPlayed = false;
                  }, 900);
                }

                // Ouverture du coffre
                if (!item.opened && keys.use.pressed) {
                  this.keys -= 1;
                  item.opened = true;

                  setTimeout(() => {
                    this.updateKey();
                    this.openChest(item);
                  }, 300);
                }
              }
            }
            break;

          case 'door':
            if (keys.use.pressed && !this.entering && !this.isDead) {
              this.entering = true;
              this.annimPlayed = true;

              if (this.electricHammer) this.switchSprite(`doorIn${this.lastDirection}Electric`);
              else this.switchSprite(`doorIn${this.lastDirection}`);

              item.switchSprite('opening');
              setTimeout(() => {
                item.switchSprite('idle');
              }, 1500);
            } else {
              // Dialogue "E"
              if (!dialogue.beingPlayed && !this.entering) {
                dialogue.active = true;
                dialogue.beingPlayed = true;
                dialogue.currentFrame = 0;
                dialogue.offset.x = 24;
                dialogue.switchSprite('e');

                setTimeout(() => {
                  dialogue.active = false;
                  dialogue.beingPlayed = false;
                }, 900);
              }
            }
            break;

          case 'candle':
            if (!item.opened && !this.isDead) {              
              if (keys.use.pressed) {
                item.switchSprite('light');
                item.opened = true;

                spawn.player.x = item.position.x - 16;
                spawn.player.y = item.position.y;

                if (-item.position.y + 84 < -450) spawn.camera.y = -450;
                else if (-item.position.y + 84 > -40) spawn.camera.y = -10;
                else spawn.camera.y = -item.position.y + 140;

                if (-item.position.x + 220 < -760) spawn.camera.x = -760;
                else spawn.camera.x = -item.position.x + 220;
              } else {
                // Dialogue "E"
                if (!dialogue.beingPlayed) {
                  dialogue.active = true;
                  dialogue.beingPlayed = true;
                  dialogue.currentFrame = 0;
                  dialogue.offset.x = 24;
                  dialogue.switchSprite('e');
  
                  setTimeout(() => {
                    dialogue.active = false;
                    dialogue.beingPlayed = false;
                  }, 900);
                }
              }
            }
            break;

          case 'box':
            if (!item.isCaptured && !this.isDead && !this.hiding) {              
              if (keys.use.pressed && this.useCd < 0) {
                item.isCaptured = true;
                
                this.hiding = item;
                this.useCd = 20;
              } else {
                // Dialogue "E"
                if (!dialogue.beingPlayed) {
                  dialogue.active = true;
                  dialogue.beingPlayed = true;
                  dialogue.currentFrame = 0;
                  dialogue.offset.x = 24;
                  dialogue.offset.y = 2;
                  dialogue.switchSprite('e');
  
                  setTimeout(() => {
                    dialogue.active = false;
                    dialogue.beingPlayed = false;
                  }, 900);
                }
              }
            }
            break;

          case 'code':
            if (keys.use.pressed && item.active) {              
              inMenu = true;
              chronoActive = false;
              document.querySelector('.popup-digicode').classList.remove('hide')
            }
            break;
        }

        if (item.isCaptured) {
          item.oldposition.x = item.hitbox.position.x;
          item.oldposition.y = item.hitbox.position.y;
          item.hitbox.position.x = -1000;
          item.hitbox.position.y = -1000;
        }
      }
    });
  }

  updateScore() {
    scoreUnit.src = './img/score/numbers/0.png';
    scoreDozen.src = './img/score/numbers/0.png';
    scoreHundred.src = './img/score/numbers/0.png';

    switch (true) {
      case this.score <= 9:
        scoreUnit.src = `./img/score/numbers/${this.score}.png`;
        break;

      case this.score <= 99:
        scoreUnit.src = `./img/score/numbers/${this.score % 10}.png`;
        scoreDozen.src = `./img/score/numbers/${(this.score - (this.score % 10)) / 10 }.png`;
        break;

      case this.score <= 999:
        scoreUnit.src = `./img/score/numbers/${this.score % 10}.png`;
        scoreDozen.src = `./img/score/numbers/${(this.score - (this.score % 10)) / 10  % 10}.png`;
        scoreHundred.src = `./img/score/numbers/${(this.score - (this.score % 100)) / 100}.png`;
        break;

      default:
        scoreUnit.src = './img/score/numbers/9.png';
        scoreDozen.src = './img/score/numbers/9.png';
        scoreHundred.src = './img/score/numbers/9.png';
        break;
    }
  }

  updateKey() {
    if (this.keys > 0) keysHUD.classList.remove('hide');
    else keysHUD.classList.add('hide');

    keysNumber.src = `./img/score/numbers/${this.keys}.png`;
  }

  openChest(chest) {
    chest.switchSprite('opening');

    setTimeout(() => {
      chest.reOpenable = true
      chronoActive = false;
      inMenu = true;
      chest.switchSprite('opened');

      const popupMessage = document.querySelector('.popup-message');
      popupMessage.classList.remove('hide');
      popupMessage.querySelector('.message').style.backgroundImage = `url(./img/messages/${chest.message}.png)`;
    
      if (level === 8 && chest.message === 'm819045214') {
        this.electricHammer = true;

        spawn.player.x = chest.position.x - 16;
        spawn.player.y = chest.position.y;

        if (-chest.position.y + 84 < -450) spawn.camera.y = -450;
        else if (-chest.position.y + 84 > -40) spawn.camera.y = -10;
        else spawn.camera.y = -chest.position.y + 140;

        if (-chest.position.x + 220 < -760) spawn.camera.x = -760;
        else spawn.camera.x = -chest.position.x + 220;
      }    

      // Coffre « MERCI » du niveau final : le niveau 8 est considéré comme terminé
      // (writePB passe max_level_cleared à 8 => marteau électrique sur la sélection des niveaux)
      if (level === 8 && chest.message === 'm822148465' && !chest.levelSent) {
        chest.levelSent = true;
        finishFinalLevel();
      }
    }, 1100);
  }

  use() {
    if (this.hiding && this.useCd < 0) this.unhide();    
  }

  unhide() {
    this.position.y -= 18;
    this.jump();

    if (this.electricHammer) this.switchSprite(`idle${this.lastDirection}Electric`);
    else this.switchSprite(`idle${this.lastDirection}`);

    const saveSpawnPosition = { ...this.hiding.spawnPosition };

    this.hiding.isCaptured = false;
    if(this.lastDirection === 'Left') this.hiding.position.x = this.hitbox.position.x - 4;
    else this.hiding.position.x = this.hitbox.position.x - 3;    
    this.hiding.position.y = this.hitbox.position.y - 3;

    this.hiding.switchSprite(`idle${this.lastDirection}`);
    this.hiding.lastDirection = this.lastDirection;
    this.hiding.spawnPosition = saveSpawnPosition;

    this.hiding = false;
    this.useCd = 40;
  }
}