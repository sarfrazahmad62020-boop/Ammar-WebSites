class Star {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.reset();
    this.y = Math.random() * height;
  }

  reset() {
    this.x = Math.random() * this.width;
    this.y = -10;
    this.size = Math.random() * 2 + 0.5;
    this.speed = this.size * 2 + 0.5;
    this.brightness = Math.random() * 0.5 + 0.3;
    this.twinkle = Math.random() * Math.PI * 2;
  }

  update() {
    this.y += this.speed;
    this.twinkle += 0.05;
    if (this.y > this.height + 10) this.reset();
  }
}

module.exports = Star;
