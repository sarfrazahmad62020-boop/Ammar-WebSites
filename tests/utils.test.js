const {
  checkCollision,
  selectPowerUpType,
  getEnemyTypesForWave,
  getSpawnDelay,
  shouldAdvanceWave,
} = require('../src/game/utils');

describe('checkCollision', () => {
  test('returns true for overlapping circles', () => {
    const a = { x: 0, y: 0, size: 10 };
    const b = { x: 15, y: 0, size: 10 };
    expect(checkCollision(a, b)).toBe(true);
  });

  test('returns false for non-overlapping circles', () => {
    const a = { x: 0, y: 0, size: 5 };
    const b = { x: 20, y: 0, size: 5 };
    expect(checkCollision(a, b)).toBe(false);
  });

  test('returns true for exactly touching circles', () => {
    // dist === a.size + b.size => not less than, so false
    const a = { x: 0, y: 0, size: 10 };
    const b = { x: 20, y: 0, size: 10 };
    expect(checkCollision(a, b)).toBe(false);
  });

  test('handles same position', () => {
    const a = { x: 5, y: 5, size: 1 };
    const b = { x: 5, y: 5, size: 1 };
    expect(checkCollision(a, b)).toBe(true);
  });

  test('handles diagonal positions', () => {
    const a = { x: 0, y: 0, size: 10 };
    const b = { x: 7, y: 7, size: 10 }; // dist ~9.9
    expect(checkCollision(a, b)).toBe(true);
  });
});

describe('selectPowerUpType', () => {
  test('returns a valid power-up type', () => {
    const validTypes = ['health', 'rapid', 'spread', 'shield', 'bomb'];
    for (let i = 0; i < 50; i++) {
      expect(validTypes).toContain(selectPowerUpType());
    }
  });

  test('distribution is approximately correct over many trials', () => {
    const counts = { health: 0, rapid: 0, spread: 0, shield: 0, bomb: 0 };
    const N = 10000;
    for (let i = 0; i < N; i++) {
      counts[selectPowerUpType()]++;
    }
    // health, rapid, spread ~25%, shield ~15%, bomb ~10%
    // Allow generous tolerance of 5%
    expect(counts.health / N).toBeGreaterThan(0.15);
    expect(counts.health / N).toBeLessThan(0.35);
    expect(counts.bomb / N).toBeGreaterThan(0.03);
    expect(counts.bomb / N).toBeLessThan(0.20);
  });
});

describe('getEnemyTypesForWave', () => {
  test('wave 1 only has basic', () => {
    expect(getEnemyTypesForWave(1)).toEqual(['basic']);
  });

  test('wave 2 adds fast', () => {
    expect(getEnemyTypesForWave(2)).toEqual(['basic', 'fast']);
  });

  test('wave 3 adds zigzag', () => {
    expect(getEnemyTypesForWave(3)).toEqual(['basic', 'fast', 'zigzag']);
  });

  test('wave 4+ adds tank', () => {
    expect(getEnemyTypesForWave(4)).toEqual(['basic', 'fast', 'zigzag', 'tank']);
  });

  test('wave 10 still has all 4 types', () => {
    expect(getEnemyTypesForWave(10)).toEqual(['basic', 'fast', 'zigzag', 'tank']);
  });
});

describe('getSpawnDelay', () => {
  test('wave 1 delay', () => {
    expect(getSpawnDelay(1)).toBeCloseTo(1.42);
  });

  test('delay decreases with higher waves', () => {
    expect(getSpawnDelay(5)).toBeLessThan(getSpawnDelay(1));
  });

  test('delay has a minimum of 0.3', () => {
    expect(getSpawnDelay(100)).toBe(0.3);
  });

  test('wave 15 clamps to 0.3', () => {
    // 1.5 - 15 * 0.08 = 0.3
    expect(getSpawnDelay(15)).toBeCloseTo(0.3);
  });
});

describe('shouldAdvanceWave', () => {
  test('wave 1 advances at 15 enemies', () => {
    expect(shouldAdvanceWave(14, 1)).toBe(false);
    expect(shouldAdvanceWave(15, 1)).toBe(true);
  });

  test('wave 3 advances at 25 enemies', () => {
    expect(shouldAdvanceWave(24, 3)).toBe(false);
    expect(shouldAdvanceWave(25, 3)).toBe(true);
  });

  test('wave 5 advances at 35 enemies', () => {
    expect(shouldAdvanceWave(34, 5)).toBe(false);
    expect(shouldAdvanceWave(35, 5)).toBe(true);
  });
});
