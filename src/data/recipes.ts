import type { GridConfig } from '../types/grid';

export type SystemRecipe = { id: string; name: string; description: string; patch: Pick<GridConfig, 'columns' | 'rows' | 'margin' | 'gutter' | 'baseline' | 'safeArea'> };
export const SYSTEM_RECIPES: SystemRecipe[] = [
  { id: 'editorial-8', name: 'Editorial 8', description: 'Spacious, type-led layouts', patch: { columns: 8, rows: 6, margin: 72, gutter: 24, baseline: 8, safeArea: 56 } },
  { id: 'modular-12', name: 'Modular 12', description: 'Flexible content system', patch: { columns: 12, rows: 8, margin: 64, gutter: 24, baseline: 8, safeArea: 48 } },
  { id: 'social-6', name: 'Social 6', description: 'Portrait-first balance', patch: { columns: 6, rows: 8, margin: 64, gutter: 20, baseline: 8, safeArea: 64 } },
];
