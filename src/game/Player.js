class Player {
  constructor(width = 800, height = 600) {
    this.x = width / 2;
    this.y = height - 120;
    this.width = 40;
    this.height = 50;
    this.shootTimer = 0;
    this.shootDelay = 0.12;
    this.trail = [];
    this.invulnerable = 0;
    this.rapidFire = false;
    this.spreadShot = false;
    this.screenWidth = width;
    this.screenHeight = height;
  }

  update(dt, mouseX, mouseY) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    this.x += dx * 0.12;
    this.y += dy * 0.12;

    // Clamp to screen
    this.x = Math.max(20, Math.min(this.screenWidth - 20, this.x));
    this.y = Math.max(20, Math.min(this.screenHeight - 20, this.y));

    // Trail
    this.trail.unshift({ x: this.x, y: this.y + 25 });
    if (this.trail.length > 15) this.trail.pop();

    if (this.shootTimer > 0) this.shootTimer -= dt;
    if (this.invulnerable > 0) this.invulnerable -= dt;
  }

  takeDamage(amount, health, lives) {
    if (this.invulnerable > 0) return { health, lives, damaged: false };

    health -= amount;
    this.invulnerable = 1.5;

    if (health <= 0) {
      lives--;
      if (lives <= 0) {
        return { health: 0, lives: 0, damaged: true, gameOver: true };
      } else {
        health = 100;
        this.invulnerable = 3;
        return { health, lives, damaged: true, gameOver: false };
      }
    }

    return { health, lives, damaged: true, gameOver: false };
  }
}

module.exports = Player;
