import { describe, expect, it } from 'vitest';
import { getSystemHealth } from './quality';

describe('system health', () => {
  it('flags content that is too close to the safe area', () => {
    const health = getSystemHealth({
      width: 1440,
      height: 900,
      safeArea: 64,
      baseline: 8,
      elements: [{ x: 20, y: 80, width: 200, height: 40, type: 'text', fontSize: 16 }],
    });

    expect(health.safeArea.state).toBe('refine');
    expect(health.safeArea.message).toMatch(/safe area/i);
  });
});
