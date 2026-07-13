import type { CanvasElement, FormatPreset, GridConfig } from '../types/grid';

export type Project = {
  id: string;
  name: string;
  grid: GridConfig;
  elements: CanvasElement[];
  selectedElementId: string | null;
};

export type ProjectAction =
  | { type: 'apply-preset'; preset: FormatPreset }
  | { type: 'set-grid'; patch: Partial<GridConfig> }
  | { type: 'set-name'; name: string }
  | { type: 'add-element'; element: CanvasElement }
  | { type: 'update-element'; id: string; patch: Partial<CanvasElement> }
  | { type: 'remove-element'; id: string }
  | { type: 'select-element'; id: string | null }
  | { type: 'replace-project'; project: Project };

const gridFromPreset = (preset: FormatPreset): GridConfig => ({
  width: preset.width,
  height: preset.height,
  columns: preset.columns,
  rows: preset.rows,
  margin: preset.margin,
  gutter: preset.gutter,
  baseline: 8,
  safeArea: Math.max(24, Math.round(preset.margin * 0.75)),
  gridColor: '#4c80ff',
  gridOpacity: 0.45,
  showColumns: true,
  showRows: true,
  showBaseline: false,
  showSafeArea: false,
  snapToGrid: true,
});

export const createProject = (preset: FormatPreset, name = 'Untitled system'): Project => ({
  id: crypto.randomUUID(),
  name,
  grid: gridFromPreset(preset),
  elements: [],
  selectedElementId: null,
});

export function projectReducer(project: Project, action: ProjectAction): Project {
  switch (action.type) {
    case 'apply-preset':
      return { ...project, grid: gridFromPreset(action.preset) };
    case 'set-grid':
      return { ...project, grid: { ...project.grid, ...action.patch } };
    case 'set-name':
      return { ...project, name: action.name };
    case 'add-element':
      return { ...project, elements: [...project.elements, action.element], selectedElementId: action.element.id };
    case 'update-element':
      return { ...project, elements: project.elements.map((element) => element.id === action.id ? { ...element, ...action.patch } as CanvasElement : element) };
    case 'remove-element':
      return { ...project, elements: project.elements.filter((element) => element.id !== action.id), selectedElementId: project.selectedElementId === action.id ? null : project.selectedElementId };
    case 'select-element':
      return { ...project, selectedElementId: action.id };
    case 'replace-project':
      return action.project;
  }
}
