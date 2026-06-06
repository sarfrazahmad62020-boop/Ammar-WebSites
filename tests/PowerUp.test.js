const PowerUp = require('../src/game/PowerUp');

describe('PowerUp', () => {
  const TYPES = [
    { type: 'health', color: '#ff4444', icon: '+' },
    { type: 'rapid', color: '#ffff00', icon: 'R' },
    { type: 'spread', color: '#00ff00', icon: 'S' },
    { type: 'shield', color: '#00ffff', icon: '\u25C7' },
    { type: 'bomb', color: '#ff00ff', icon: 'B' },
  ];

  test.each(TYPES)('$type power-up has correct color and icon', ({ type, color, icon }) => {
    const pu = new PowerUp(100, 200, type);
    expect(pu.color).toBe(color);
    expect(pu.icon).toBe(icon);
    expect(pu.x).toBe(100);
    expect(pu.y).toBe(200);
    expect(pu.speed).toBe(1.5);
    expect(pu.size).toBe(15);
    expect(pu.time).toBe(0);
  });

  test('unknown type throws error', () => {
    expect(() => new PowerUp(0, 0, 'invalid')).toThrow('Unknown power-up type');
  });

  test('update moves power-up downward', () => {
    const pu = new PowerUp(100, 200, 'health');
    pu.update(0.5);
    expect(pu.y).toBeCloseTo(200 + 1.5);
    expect(pu.time).toBeCloseTo(0.5);
  });

  test('isOffscreen returns true when below screen', () => {
    const pu = new PowerUp(100, 700, 'health');
    expect(pu.isOffscreen(600)).toBe(true);
  });

  test('isOffscreen returns false when onscreen', () => {
    const pu = new PowerUp(100, 300, 'health');
    expect(pu.isOffscreen(600)).toBe(false);
  });

  test('isOffscreen boundary: exactly at height + 30', () => {
    const pu = new PowerUp(100, 630, 'health');
    // y > height + 30 => 630 > 630 is false
    expect(pu.isOffscreen(600)).toBe(false);
  });

  test('isOffscreen boundary: just past height + 30', () => {
    const pu = new PowerUp(100, 631, 'health');
    expect(pu.isOffscreen(600)).toBe(true);
  });
});
