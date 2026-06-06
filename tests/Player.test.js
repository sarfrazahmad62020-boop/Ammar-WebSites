const Player = require('../src/game/Player');

describe('Player', () => {
  test('constructor sets default position at bottom-center', () => {
    const p = new Player(800, 600);
    expect(p.x).toBe(400);
    expect(p.y).toBe(480);
    expect(p.shootTimer).toBe(0);
    expect(p.invulnerable).toBe(0);
    expect(p.rapidFire).toBe(false);
    expect(p.spreadShot).toBe(false);
  });

  test('update moves player toward mouse', () => {
    const p = new Player(800, 600);
    const startX = p.x;
    p.update(0.016, 500, 400);
    expect(p.x).toBeGreaterThan(startX);
    expect(p.y).toBeLessThan(480); // moving up toward mouseY=400
  });

  test('update clamps player within screen bounds', () => {
    const p = new Player(800, 600);
    p.update(0.016, -100, -100);
    expect(p.x).toBeGreaterThanOrEqual(20);
    expect(p.y).toBeGreaterThanOrEqual(20);
  });

  test('update decrements shootTimer', () => {
    const p = new Player(800, 600);
    p.shootTimer = 0.5;
    p.update(0.1, 400, 300);
    expect(p.shootTimer).toBeCloseTo(0.4);
  });

  test('update decrements invulnerable', () => {
    const p = new Player(800, 600);
    p.invulnerable = 1.0;
    p.update(0.1, 400, 300);
    expect(p.invulnerable).toBeCloseTo(0.9);
  });

  test('update builds trail up to 15 entries', () => {
    const p = new Player(800, 600);
    for (let i = 0; i < 20; i++) p.update(0.016, 400, 300);
    expect(p.trail.length).toBe(15);
  });

  describe('takeDamage', () => {
    test('returns unchanged state when invulnerable', () => {
      const p = new Player();
      p.invulnerable = 2;
      const result = p.takeDamage(25, 100, 3);
      expect(result).toEqual({ health: 100, lives: 3, damaged: false });
    });

    test('reduces health and sets invulnerability', () => {
      const p = new Player();
      const result = p.takeDamage(25, 100, 3);
      expect(result.health).toBe(75);
      expect(result.lives).toBe(3);
      expect(result.damaged).toBe(true);
      expect(result.gameOver).toBe(false);
      expect(p.invulnerable).toBe(1.5);
    });

    test('loses a life when health drops to 0', () => {
      const p = new Player();
      const result = p.takeDamage(100, 100, 3);
      expect(result.health).toBe(100); // reset
      expect(result.lives).toBe(2);
      expect(result.gameOver).toBe(false);
      expect(p.invulnerable).toBe(3);
    });

    test('game over when last life is lost', () => {
      const p = new Player();
      const result = p.takeDamage(100, 100, 1);
      expect(result.health).toBe(0);
      expect(result.lives).toBe(0);
      expect(result.gameOver).toBe(true);
    });

    test('damage exceeding health still triggers life loss', () => {
      const p = new Player();
      const result = p.takeDamage(200, 50, 2);
      expect(result.health).toBe(100); // reset to 100
      expect(result.lives).toBe(1);
      expect(result.gameOver).toBe(false);
    });
  });
});
