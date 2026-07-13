import { describe, expect, it } from 'vitest';
import { columnWidth, snapValue } from './grid';

describe('grid geometry', () => {
  it('subtracts margins and gutters before dividing a column system', () => {
    expect(columnWidth({ width: 1440, columns: 12, margin: 64, gutter: 24 })).toBeCloseTo(87.33, 2);
  });

  it('snaps positions to a baseline step', () => {
    expect(snapValue(37, 8)).toBe(40);
  });
});
