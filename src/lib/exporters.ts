import type { GridConfig } from '../types/grid';

export const toCssTokens = (grid: GridConfig) => `:root {
  --grid-width: ${grid.width}px;
  --grid-height: ${grid.height}px;
  --grid-columns: ${grid.columns};
  --grid-rows: ${grid.rows};
  --grid-margin: ${grid.margin}px;
  --grid-gutter: ${grid.gutter}px;
  --grid-baseline: ${grid.baseline}px;
  --grid-safe-area: ${grid.safeArea}px;
}`;

export function toGridSvg(grid: GridConfig) {
  const column = (grid.width - grid.margin * 2 - grid.gutter * (grid.columns - 1)) / grid.columns;
  const vertical = Array.from({ length: grid.columns + 1 }, (_, index) => {
    const x = grid.margin + index * (column + grid.gutter) - (index === grid.columns ? grid.gutter : 0);
    return `<path d="M${x} 0V${grid.height}"/>`;
  }).join('');
  const row = (grid.height - grid.margin * 2) / grid.rows;
  const horizontal = Array.from({ length: grid.rows + 1 }, (_, index) => `<path d="M0 ${grid.margin + index * row}H${grid.width}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${grid.width} ${grid.height}" fill="none"><g stroke="${grid.gridColor}" stroke-opacity="${grid.gridOpacity}">${vertical}${horizontal}</g></svg>`;
}

export function downloadFile(name: string, body: string, type: string) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}
