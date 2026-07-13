import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { getPreset } from '../data/presets';
import { createProject } from '../state/project';
import { Editor } from './Editor';

describe('composition controls', () => {
  afterEach(cleanup);
  it('adds an editable text block to the selected artboard', async () => {
    render(<Editor initialProject={createProject(getPreset('web-desktop')!)} onExit={() => undefined} />);

    await userEvent.click(screen.getByRole('button', { name: /add text/i }));

    expect(screen.getAllByText('New headline').length).toBeGreaterThan(0);
    expect(screen.getByLabelText('Content')).toBeTruthy();
  });

  it('updates the selected headline from the content property', async () => {
    render(<Editor initialProject={createProject(getPreset('web-desktop')!)} onExit={() => undefined} />);
    await userEvent.click(screen.getByRole('button', { name: /add text/i }));
    const content = screen.getByLabelText('Content');
    await userEvent.clear(content);
    await userEvent.type(content, 'Grid systems');

    expect(screen.getAllByText('Grid systems').length).toBeGreaterThan(0);
  });
});
