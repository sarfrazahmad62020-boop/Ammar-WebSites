const Star = require('../src/game/Star');

describe('Star', () => {
  const WIDTH = 800;
  const HEIGHT = 600;

  test('constructor initializes position within bounds', () => {
    const star = new Star(WIDTH, HEIGHT);
    expect(star.x).toBeGreaterThanOrEqual(0);
    expect(star.x).toBeLessThanOrEqual(WIDTH);
    expect(star.y).toBeGreaterThanOrEqual(0);
    expect(star.y).toBeLessThanOrEqual(HEIGHT);
  });

  test('constructor sets size, speed, brightness, and twinkle', () => {
    const star = new Star(WIDTH, HEIGHT);
    expect(star.size).toBeGreaterThanOrEqual(0.5);
    expect(star.size).toBeLessThanOrEqual(2.5);
    expect(star.speed).toBeGreaterThan(0);
    expect(star.brightness).toBeGreaterThanOrEqual(0.3);
    expect(star.brightness).toBeLessThanOrEqual(0.8);
    expect(typeof star.twinkle).toBe('number');
  });

  test('update moves star downward', () => {
    const star = new Star(WIDTH, HEIGHT);
    star.y = 100;
    const initialY = star.y;
    const initialTwinkle = star.twinkle;
    star.update();
    expect(star.y).toBeGreaterThan(initialY);
    expect(star.twinkle).toBeCloseTo(initialTwinkle + 0.05);
  });

  test('reset repositions star to top when it goes offscreen', () => {
    const star = new Star(WIDTH, HEIGHT);
    star.y = HEIGHT + 20; // past bottom
    star.update();
    // After update, if y > height + 10, reset() is called which sets y = -10
    expect(star.y).toBe(-10);
  });

  test('stores width and height', () => {
    const star = new Star(WIDTH, HEIGHT);
    expect(star.width).toBe(WIDTH);
    expect(star.height).toBe(HEIGHT);
  });
});
