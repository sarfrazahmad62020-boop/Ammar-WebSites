class PowerUp {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.speed = 1.5;
    this.size = 15;
    this.time = 0;

    switch (type) {
      case 'health':
        this.color = '#ff4444';
        this.icon = '+';
        break;
      case 'rapid':
        this.color = '#ffff00';
        this.icon = 'R';
        break;
      case 'spread':
        this.color = '#00ff00';
        this.icon = 'S';
        break;
      case 'shield':
        this.color = '#00ffff';
        this.icon = '\u25C7';
        break;
      case 'bomb':
        this.color = '#ff00ff';
        this.icon = 'B';
        break;
      default:
        throw new Error(`Unknown power-up type: ${type}`);
    }
  }

  update(dt) {
    this.y += this.speed;
    this.time += dt;
  }

  isOffscreen(height) {
    return this.y > height + 30;
  }
}

module.exports = PowerUp;
