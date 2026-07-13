import { describe, expect, it } from 'vitest';
import { getPreset } from '../data/presets';
import { createProject, projectReducer } from './project';

describe('project state', () => {
  it('creates a project from a selected social preset', () => {
    const project = createProject(getPreset('web-desktop')!);
    const next = projectReducer(project, { type: 'apply-preset', preset: getPreset('instagram-portrait')! });

    expect(next.grid).toMatchObject({ width: 1080, height: 1350, columns: 6 });
  });
});
