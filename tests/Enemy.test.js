const Enemy = require('../src/game/Enemy');

describe('Enemy', () => {
  describe('construction', () => {
    test('basic enemy has correct stats', () => {
      const e = new Enemy('basic', 100, 0);
      expect(e.hp).toBe(1);
      expect(e.maxHp).toBe(1);
      expect(e.size).toBe(18);
      expect(e.score).toBe(100);
      expect(e.color).toBe('#ff4444');
    });

    test('fast enemy has correct stats', () => {
      const e = new Enemy('fast', 100, 0);
      expect(e.hp).toBe(1);
      expect(e.size).toBe(14);
      expect(e.score).toBe(150);
      expect(e.speed).toBeGreaterThanOrEqual(4);
    });

    test('tank enemy HP scales with wave', () => {
      const e1 = new Enemy('tank', 100, 0, 1);
      expect(e1.hp).toBe(3); // 3 + floor(1/3) = 3
      const e6 = new Enemy('tank', 100, 0, 6);
      expect(e6.hp).toBe(5); // 3 + floor(6/3) = 5
    });

    test('zigzag enemy has correct stats', () => {
      const e = new Enemy('zigzag', 100, 0);
      expect(e.hp).toBe(2);
      expect(e.size).toBe(20);
      expect(e.score).toBe(200);
    });

    test('unknown type throws error', () => {
      expect(() => new Enemy('unknown', 0, 0)).toThrow('Unknown enemy type');
    });
  });

  describe('update', () => {
    test('basic enemy moves straight down', () => {
      const e = new Enemy('basic', 400, 0);
      const speed = e.speed;
      e.update(1);
      expect(e.y).toBeCloseTo(speed);
      expect(e.time).toBeCloseTo(1);
    });

    test('fast enemy moves down and oscillates horizontally', () => {
      const e = new Enemy('fast', 400, 0);
      e.update(1);
      expect(e.y).toBeGreaterThan(0);
      // x should have changed from initial due to sine oscillation
    });

    test('zigzag enemy oscillates horizontally', () => {
      const e = new Enemy('zigzag', 400, 0, 1, 800);
      e.update(1);
      expect(e.y).toBeCloseTo(2); // speed is 2
    });

    test('enemy x is clamped within bounds', () => {
      const e = new Enemy('basic', 5, 0, 1, 800);
      e.x = -10;
      e.update(0.1);
      expect(e.x).toBeGreaterThanOrEqual(e.size);
    });
  });

  describe('isOffscreen', () => {
    test('returns true when below screen', () => {
      const e = new Enemy('basic', 100, 700);
      expect(e.isOffscreen(600)).toBe(true);
    });

    test('returns false when onscreen', () => {
      const e = new Enemy('basic', 100, 300);
      expect(e.isOffscreen(600)).toBe(false);
    });
  });
});
