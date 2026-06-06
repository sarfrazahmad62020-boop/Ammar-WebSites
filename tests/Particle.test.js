const Particle = require('../src/game/Particle');

describe('Particle', () => {
  test('constructor sets initial properties', () => {
    const p = new Particle(10, 20, '#ff0000', 5, 1);
    expect(p.x).toBe(10);
    expect(p.y).toBe(20);
    expect(p.color).toBe('#ff0000');
    expect(p.life).toBe(1);
    expect(p.maxLife).toBe(1);
    expect(p.size).toBeGreaterThanOrEqual(1);
    expect(p.size).toBeLessThanOrEqual(4);
  });

  test('update moves particle and decays velocity', () => {
    const p = new Particle(0, 0, '#fff', 5, 1);
    const oldVx = p.vx;
    const oldVy = p.vy;
    p.update(0.1);
    expect(p.x).toBeCloseTo(oldVx);
    expect(p.y).toBeCloseTo(oldVy);
    expect(p.vx).toBeCloseTo(oldVx * 0.98);
    expect(p.vy).toBeCloseTo(oldVy * 0.98);
    expect(p.life).toBeCloseTo(0.9);
  });

  test('isDead returns false when alive', () => {
    const p = new Particle(0, 0, '#fff', 5, 1);
    expect(p.isDead()).toBe(false);
  });

  test('isDead returns true when life reaches 0', () => {
    const p = new Particle(0, 0, '#fff', 5, 0.1);
    p.update(0.1);
    expect(p.isDead()).toBe(true);
  });

  test('isDead returns true when life goes negative', () => {
    const p = new Particle(0, 0, '#fff', 5, 0.05);
    p.update(0.1);
    expect(p.isDead()).toBe(true);
  });

  test('defaults: speed=5 and life=1', () => {
    const p = new Particle(0, 0, '#aaa');
    expect(p.life).toBe(1);
    expect(p.maxLife).toBe(1);
  });

  test('multiple updates gradually slow particle', () => {
    const p = new Particle(0, 0, '#fff', 10, 5);
    const initialSpeed = Math.sqrt(p.vx ** 2 + p.vy ** 2);
    for (let i = 0; i < 50; i++) p.update(0.016);
    const finalSpeed = Math.sqrt(p.vx ** 2 + p.vy ** 2);
    expect(finalSpeed).toBeLessThan(initialSpeed);
  });
});
