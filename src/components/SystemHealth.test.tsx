import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SystemHealth } from './SystemHealth';

describe('SystemHealth', () => {
  it('shows an actionable safe-area refinement', () => {
    render(<SystemHealth health={{ alignment: { state: 'pass', message: 'Aligned' }, baseline: { state: 'pass', message: 'On baseline' }, safeArea: { state: 'refine', message: 'Move content inside the safe area before export.' }, hierarchy: { state: 'pass', message: 'Clear hierarchy' }, balance: { state: 'pass', message: 'Balanced' } }} />);
    expect(screen.getByText(/move content inside the safe area/i)).toBeTruthy();
  });
});
