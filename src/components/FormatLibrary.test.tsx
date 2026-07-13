import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FormatLibrary } from './FormatLibrary';

describe('FormatLibrary', () => {
  it('opens the selected preset in the editor', async () => {
    const onSelect = vi.fn();
    render(<FormatLibrary onSelect={onSelect} />);

    await userEvent.click(screen.getByRole('button', { name: /instagram portrait/i }));

    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'instagram-portrait' }));
  });
});
