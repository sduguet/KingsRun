class Item extends Sprite {
  constructor({
    position,
    imageSrc,
    frameRate,
    frameBuffer,
    scale = 0.5,
    animations,
    hitbox = {
      width: 10,
      height: 10,
      offsetX: 0,
      offsetY: 0
    },
    nature,
    collision = false,
    lastDirection = false,
    active = true,
    message = ''
  }) {
    super({ imageSrc, frameRate, scale, frameBuffer });

    this.position = position;
    this.oldposition = {
      x: position.x + hitbox.offsetX,
      y: position.y + hitbox.offsetY,
    };
    this.spawnPosition = position;
    this.nature = nature;
    this.isCaptured = false;
    this.opened = false;
    this.reOpenable = false;
    this.hitbox = {
      position: {
        x: this.position.x + hitbox.offsetX,
        y: this.position.y + hitbox.offsetY,
      },
      width: hitbox.width,
      height: hitbox.height,
    };
    this.savedHitbox = {
      position: {
        x: this.position.x + hitbox.offsetX,
        y: this.position.y + hitbox.offsetY,
      },
      width: hitbox.width,
      height: hitbox.height,
    };
    if (collision) {
      this.collision = {
        position: {
          x: this.position.x + collision.offsetX,
          y: this.position.y + collision.offsetY,
        },
        width: collision.width,
        height: collision.height,
      };
    } else this.collision = false;
    this.lastDirection = lastDirection;
    this.velocity = {
      x: 0,
      y: 1,
    };
    this.animations = animations;
    for (let key in this.animations) {
      const image = new Image();
      image.src = this.animations[key].imageSrc;

      this.animations[key].image = image;
    }
    this.active = active;
    this.message = message;
  }
  switchSprite(key) {
    if (this.image === this.animations[key].image || !this.loaded) return;

    this.currentFrame = 0;
    this.image = this.animations[key].image;
    this.frameBuffer = this.animations[key].frameBuffer;
    this.frameRate = this.animations[key].frameRate;
  }


  update() {
    if (this.isCaptured) return;
    
    /* draws out the image */
    // c.fillStyle = 'rgba(0, 255, 0, 0.2)';
    // c.fillRect(this.position.x, this.position.y, this.width, this.height);

    if (!this.active) {
      this.hitbox.position.x = -1000;
      this.hitbox.position.y = -1000;
    }

    /* draw the hitbox */
    // c.fillStyle = 'rgba(0, 0, 255, 0.4)';
    // c.fillRect(
    //   this.hitbox.position.x,
    //   this.hitbox.position.y,
    //   this.hitbox.width,
    //   this.hitbox.height
    // );

    if (this.collision) {
      /* draw the collision */
      // c.fillStyle = 'rgba(255, 0, 0, 0.4)';
      // c.fillRect(
      //   this.collision.position.x,
      //   this.collision.position.y,
      //   this.collision.width,  
      //   this.collision.height
      // );

      this.updateCollisionAndHitbox()
      this.applyGravity();
      this.updateCollisionAndHitbox()
      this.checkForVerticalCollisions();
      this.checkForVerticalItemCollisions();
    }

    this.updateFrames();
    this.draw();
  }

  applyGravity() {
    this.velocity.y += gravity;
    this.position.y += this.velocity.y;
  }

  checkForVerticalCollisions() {
    for (let i = 0; i < globalCollisionBlocks.length; i += 1) {
      const collisionBlock = globalCollisionBlocks[i];
      
      if (
        collision({
          object1: this.collision,
          object2: collisionBlock,
        })
      ) {
        if (this.velocity.y > 0) {
          const offset = this.collision.position.y - this.position.y + this.collision.height;
          
          this.velocity.y = 0;
          this.position.y = collisionBlock.position.y - offset - 0.01;

          break
        }

        if (this.velocity.y < 0) {
          const offset = this.collision.position.y - this.position.y;

          this.velocity.y = 0;
          this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;
          break
        }
      }
    }
  }

  checkForVerticalItemCollisions() {    
    for (let i = 0; i < itemsCollision.length; i += 1) {
      if(!itemsCollision[i].isCaptured && this != itemsCollision[i]) {
        const itemCollisionBlock = itemsCollision[i].collision;
        
        if (
          collision({
            object1: this.collision,
            object2: itemCollisionBlock,
          })
        ) {
          if (this.velocity.y > 0) {
            const offset = this.collision.position.y - this.position.y + this.collision.height;
            
            this.velocity.y = 0;
            this.position.y = itemCollisionBlock.position.y - offset - 0.01;
  
            break
          }
  
          if (this.velocity.y < 0) {
            const offset = this.hitbox.position.y - this.position.y;
  
            this.velocity.y = 0;
            this.position.y = itemCollisionBlock.position.y + itemCollisionBlock.height - offset + 0.01;
            break
          }
        }
      }
    }
  }

  updateCollisionAndHitbox() {
    let offset = 0;
    if (this.lastDirection === 'Right') offset = -1;

    this.collision = {
      position: {
        x: this.position.x + 4 + offset,
        y: this.position.y + 3,
      },
      width: 18.5,
      height: 17,
    };

    this.hitbox = {
      position: {
        x: this.position.x - 4.5,
        y: this.position.y - 5,
      },
      width: 36,
      height: 25,
    };
  }
}