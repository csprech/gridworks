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

export type ElementBase = { id: string; x: number; y: number; width: number; height: number; hidden?: boolean };
export type TextElement = ElementBase & { type: 'text'; content: string; fontSize: number; fontWeight: number; color: string; tracking: number; lineHeight: number; align: 'left' | 'center' | 'right' };
export type ImageElement = ElementBase & { type: 'image'; src: string; alt: string; fit: 'cover' | 'contain'; opacity: number };
export type ShapeElement = ElementBase & { type: 'shape'; fill: string; radius: number };
export type CanvasElement = TextElement | ImageElement | ShapeElement;
