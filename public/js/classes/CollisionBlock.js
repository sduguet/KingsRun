class CollisionBlock {
  constructor({ position, width = 32, height = 32, nature = 'block' }) {
    this.position = position;
    this.width = width;
    this.height = height;
    this.nature = nature;
  }

  draw() {
    c.fillStyle = 'rgba(0, 255, 0, 0.4)';
    if (this.nature === 'spike') c.fillStyle = 'rgba(255, 0, 0, 0.5)';

    c.fillRect(this.position.x, this.position.y, this.width, this.height);
  }

  update() {
    this.draw();
  }
}
