const Bullet = require('../src/game/Bullet');

describe('Bullet', () => {
  test('constructor defaults: fires upward, normal size/damage', () => {
    const b = new Bullet(100, 200);
    expect(b.x).toBe(100);
    expect(b.y).toBe(200);
    expect(b.vy).toBeLessThan(0); // moving up
    expect(b.size).toBe(3);
    expect(b.damage).toBe(1);
    expect(b.isSpecial).toBe(false);
    expect(b.life).toBe(2);
  });

  test('special bullet has larger size and more damage', () => {
    const b = new Bullet(0, 0, -Math.PI / 2, 12, true);
    expect(b.size).toBe(5);
    expect(b.damage).toBe(2);
    expect(b.isSpecial).toBe(true);
  });

  test('update moves bullet by its velocity', () => {
    const b = new Bullet(100, 200, 0, 10); // fires right
    b.update(0.1);
    expect(b.x).toBeCloseTo(110);
    expect(b.y).toBeCloseTo(200);
    expect(b.life).toBeCloseTo(1.9);
  });

  test('update records trail points', () => {
    const b = new Bullet(50, 50);
    expect(b.trail.length).toBe(0);
    b.update(0.1);
    expect(b.trail.length).toBe(1);
    expect(b.trail[0]).toEqual({ x: 50, y: 50 });
  });

  test('trail is capped at 6 entries', () => {
    const b = new Bullet(0, 0);
    for (let i = 0; i < 10; i++) b.update(0.01);
    expect(b.trail.length).toBe(6);
  });

  test('isOffscreen returns true when bullet leaves left boundary', () => {
    const b = new Bullet(-25, 100);
    expect(b.isOffscreen(800, 600)).toBe(true);
  });

  test('isOffscreen returns true when bullet leaves right boundary', () => {
    const b = new Bullet(825, 100);
    expect(b.isOffscreen(800, 600)).toBe(true);
  });

  test('isOffscreen returns true when bullet goes above screen', () => {
    const b = new Bullet(100, -25);
    expect(b.isOffscreen(800, 600)).toBe(true);
  });

  test('isOffscreen returns true when bullet goes below screen', () => {
    const b = new Bullet(100, 625);
    expect(b.isOffscreen(800, 600)).toBe(true);
  });

  test('isOffscreen returns true when life expires', () => {
    const b = new Bullet(100, 100);
    b.life = 0;
    expect(b.isOffscreen(800, 600)).toBe(true);
  });

  test('isOffscreen returns false when bullet is onscreen with life', () => {
    const b = new Bullet(400, 300);
    expect(b.isOffscreen(800, 600)).toBe(false);
  });

  test('custom angle fires bullet in that direction', () => {
    const b = new Bullet(0, 0, 0, 10); // rightward
    expect(b.vx).toBeCloseTo(10);
    expect(b.vy).toBeCloseTo(0);
  });
});
