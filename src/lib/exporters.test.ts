import { describe, expect, it } from 'vitest';
import { getPreset } from '../data/presets';
import { createProject } from '../state/project';
import { toCssTokens, toGridSvg } from './exporters';

describe('system exporters', () => {
  it('exports CSS variables for the active system', () => {
    expect(toCssTokens(createProject(getPreset('web-desktop')!).grid)).toContain('--grid-columns: 12;');
  });

  it('creates an SVG overlay at the active canvas size', () => {
    expect(toGridSvg(createProject(getPreset('instagram-portrait')!).grid)).toContain('viewBox="0 0 1080 1350"');
  });
});
