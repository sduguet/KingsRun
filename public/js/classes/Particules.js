class Particules extends Sprite {
  constructor({
    position,
    imageSrc,
    frameRate = 1,
    scale = 0.5,
    animations,
    followPlayer = true,
    once = false,
    offset = {
      x: 0,
      y: 0
    },
    origin = 'player'
  }) {
    super({ imageSrc, frameRate, scale });

    this.position = position;
    this.animations = animations;
    this.active = false;
    this.timer = 0;
    this.offset = offset;
    this.followPlayer = followPlayer;
    this.once = once;
    this.beingPlayed = false;
    this.origin = origin;

    for (let key in this.animations) {
      const image = new Image();
      image.src = this.animations[key].imageSrc;

      this.animations[key].image = image;
    }
  }

  switchSprite(key) {
    if (this.image === this.animations[key].image || !this.loaded) return;
    
    this.currentFrame = 0;
    this.image = this.animations[key].image;
    this.frameBuffer = this.animations[key].frameBuffer;
    this.frameRate = this.animations[key].frameRate;
  }

  update() {
    if (this.followPlayer) {
      if (this.origin === 'player') {
        this.position.x = player.position.x + this.offset.x;
        this.position.y = player.position.y + this.offset.y;
      } else { 
        this.position.x = this.origin.x + this.offset.x;
        this.position.y = this.origin.y + this.offset.y;
      }
    }
    
    if (this.once) {
      if (this.timer > 0) this.active = true;
      else this.active = false;
    }
    
    this.timer -= 1;

    if (this.active) {
      this.draw();
      this.updateFrames();
    }
  }
}