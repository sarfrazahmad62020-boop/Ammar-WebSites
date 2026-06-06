class Bullet {
  constructor(x, y, angle = -Math.PI / 2, speed = 12, isSpecial = false) {
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.size = isSpecial ? 5 : 3;
    this.damage = isSpecial ? 2 : 1;
    this.isSpecial = isSpecial;
    this.life = 2;
    this.trail = [];
  }

  update(dt) {
    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > 6) this.trail.pop();

    this.x += this.vx;
    this.y += this.vy;
    this.life -= dt;
  }

  isOffscreen(width, height) {
    return (
      this.x < -20 ||
      this.x > width + 20 ||
      this.y < -20 ||
      this.y > height + 20 ||
      this.life <= 0
    );
  }
}

module.exports = Bullet;
