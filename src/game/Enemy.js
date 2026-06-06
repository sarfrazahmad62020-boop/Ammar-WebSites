class Enemy {
  constructor(type, x, y, wave = 1, width = 800) {
    this.type = type;
    this.x = x;
    this.y = y;
    this.angle = 0;
    this.time = 0;
    this.width = width;

    switch (type) {
      case 'basic':
        this.hp = 1;
        this.maxHp = 1;
        this.speed = 2 + Math.random();
        this.size = 18;
        this.score = 100;
        this.color = '#ff4444';
        break;
      case 'fast':
        this.hp = 1;
        this.maxHp = 1;
        this.speed = 4 + Math.random() * 2;
        this.size = 14;
        this.score = 150;
        this.color = '#ffaa00';
        break;
      case 'tank':
        this.hp = 3 + Math.floor(wave / 3);
        this.maxHp = this.hp;
        this.speed = 1 + Math.random() * 0.5;
        this.size = 28;
        this.score = 300;
        this.color = '#ff00ff';
        break;
      case 'zigzag':
        this.hp = 2;
        this.maxHp = 2;
        this.speed = 2;
        this.size = 20;
        this.score = 200;
        this.color = '#00ff88';
        break;
      default:
        throw new Error(`Unknown enemy type: ${type}`);
    }
  }

  update(dt) {
    this.time += dt;
    this.angle += dt * 3;

    switch (this.type) {
      case 'basic':
        this.y += this.speed;
        break;
      case 'fast':
        this.y += this.speed;
        this.x += Math.sin(this.time * 5) * 2;
        break;
      case 'tank':
        this.y += this.speed;
        break;
      case 'zigzag':
        this.y += this.speed;
        this.x += Math.sin(this.time * 3) * 4;
        break;
    }

    this.x = Math.max(this.size, Math.min(this.width - this.size, this.x));
  }

  isOffscreen(height) {
    return this.y > height + 50;
  }
}

module.exports = Enemy;
