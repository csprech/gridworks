import { describe, expect, it } from 'vitest';
import { FORMAT_PRESETS, getPreset } from './presets';

describe('format presets', () => {
  it('provides editable dimensions for web, print, and social media', () => {
    expect(FORMAT_PRESETS.map((preset) => preset.category)).toEqual(
      expect.arrayContaining(['Web', 'Print', 'Social']),
    );
    expect(getPreset('instagram-portrait')).toMatchObject({ width: 1080, height: 1350 });
  });
});
