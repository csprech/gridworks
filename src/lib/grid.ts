export type GridMeasurements = {
  width: number;
  columns: number;
  margin: number;
  gutter: number;
};

export const columnWidth = ({ width, columns, margin, gutter }: GridMeasurements) =>
  (width - margin * 2 - gutter * (columns - 1)) / columns;

export const snapValue = (value: number, unit: number) => Math.round(value / unit) * unit;

export const gridStep = (width: number, columns: number, margin: number, gutter: number) =>
  columnWidth({ width, columns, margin, gutter }) + gutter;
