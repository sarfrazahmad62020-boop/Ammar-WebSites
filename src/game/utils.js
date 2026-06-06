/**
 * Check circle-circle collision between two entities.
 * @param {object} a - First entity with x, y, size properties
 * @param {object} b - Second entity with x, y, size properties
 * @returns {boolean}
 */
function checkCollision(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  return dist < a.size + b.size;
}

/**
 * Select a weighted random power-up type.
 * @returns {string} The power-up type
 */
function selectPowerUpType() {
  const types = ['health', 'rapid', 'spread', 'shield', 'bomb'];
  const weights = [0.25, 0.25, 0.25, 0.15, 0.1];
  let rand = Math.random();
  let cumulative = 0;

  for (let i = 0; i < types.length; i++) {
    cumulative += weights[i];
    if (rand < cumulative) {
      return types[i];
    }
  }
  return 'health';
}

/**
 * Get the available enemy types for a given wave.
 * @param {number} wave - Current wave number
 * @returns {string[]} Array of available enemy type strings
 */
function getEnemyTypesForWave(wave) {
  const types = ['basic'];
  if (wave >= 2) types.push('fast');
  if (wave >= 3) types.push('zigzag');
  if (wave >= 4) types.push('tank');
  return types;
}

/**
 * Calculate spawn delay for enemies based on wave.
 * @param {number} wave - Current wave number
 * @returns {number} Delay in seconds
 */
function getSpawnDelay(wave) {
  return Math.max(0.3, 1.5 - wave * 0.08);
}

/**
 * Check if wave should advance.
 * @param {number} waveEnemyCount - Enemies spawned in the current wave
 * @param {number} wave - Current wave number
 * @returns {boolean}
 */
function shouldAdvanceWave(waveEnemyCount, wave) {
  return waveEnemyCount >= 10 + wave * 5;
}

module.exports = {
  checkCollision,
  selectPowerUpType,
  getEnemyTypesForWave,
  getSpawnDelay,
  shouldAdvanceWave,
};
