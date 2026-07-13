export type FormatCategory = 'Web' | 'Print' | 'Presentation' | 'Social';

export type FormatPreset = {
  id: string;
  name: string;
  category: FormatCategory;
  width: number;
  height: number;
  columns: number;
  rows: number;
  margin: number;
  gutter: number;
};

export type GridConfig = {
  width: number;
  height: number;
  columns: number;
  rows: number;
  margin: number;
  gutter: number;
  baseline: number;
  safeArea: number;
  gridColor: string;
  gridOpacity: number;
  showColumns: boolean;
  showRows: boolean;
  showBaseline: boolean;
  showSafeArea: boolean;
  snapToGrid: boolean;
};
