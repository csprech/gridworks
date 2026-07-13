import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { getPreset } from '../data/presets';
import { createProject } from '../state/project';
import { Editor } from './Editor';

describe('Editor', () => {
  it('updates visible column guides when the columns input changes', async () => {
    render(<Editor initialProject={createProject(getPreset('web-desktop')!)} onExit={() => undefined} />);
    const columns = screen.getByLabelText('Columns');
    await userEvent.clear(columns);
    await userEvent.type(columns, '8');

    expect(screen.getAllByTestId('column-guide')).toHaveLength(9);
  });
});
