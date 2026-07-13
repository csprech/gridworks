import type { GridConfig } from '../types/grid';

type InspectorProps = { grid: GridConfig; onChange: (patch: Partial<GridConfig>) => void };

const fields: Array<{ key: keyof GridConfig; label: string; min: number; max: number; step: number }> = [
  { key: 'columns', label: 'Columns', min: 1, max: 24, step: 1 },
  { key: 'rows', label: 'Rows', min: 1, max: 24, step: 1 },
  { key: 'margin', label: 'Margins', min: 0, max: 320, step: 1 },
  { key: 'gutter', label: 'Gutters', min: 0, max: 160, step: 1 },
  { key: 'baseline', label: 'Baseline', min: 2, max: 32, step: 1 },
  { key: 'safeArea', label: 'Safe area', min: 0, max: 320, step: 1 },
];

export function Inspector({ grid, onChange }: InspectorProps) {
  return (
    <aside className="inspector" aria-label="Grid settings">
      <div className="panel-heading"><span>System controls</span><b>Live</b></div>
      <fieldset className="control-group"><legend>Canvas</legend>
        <NumberControl label="Width" value={grid.width} min={64} max={9999} onChange={(width) => onChange({ width })} />
        <NumberControl label="Height" value={grid.height} min={64} max={9999} onChange={(height) => onChange({ height })} />
      </fieldset>
      <fieldset className="control-group"><legend>Grid</legend>
        {fields.map(({ key, ...field }) => <RangeControl key={key} {...field} value={grid[key] as number} onChange={(value) => onChange({ [key]: value })} />)}
      </fieldset>
      <fieldset className="control-group"><legend>Overlays</legend>
        <Toggle label="Columns" pressed={grid.showColumns} onClick={() => onChange({ showColumns: !grid.showColumns })} />
        <Toggle label="Rows" pressed={grid.showRows} onClick={() => onChange({ showRows: !grid.showRows })} />
        <Toggle label="Baseline grid" pressed={grid.showBaseline} onClick={() => onChange({ showBaseline: !grid.showBaseline })} />
        <Toggle label="Safe area" pressed={grid.showSafeArea} onClick={() => onChange({ showSafeArea: !grid.showSafeArea })} />
        <Toggle label="Snap to grid" pressed={grid.snapToGrid} onClick={() => onChange({ snapToGrid: !grid.snapToGrid })} />
      </fieldset>
    </aside>
  );
}

function NumberControl({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return <label className="number-control"><span>{label}</span><input aria-label={label} type="number" min={min} max={max} value={value} onChange={(event) => onChange(Math.max(min, Math.min(max, Number(event.target.value) || min)))} /><b>px</b></label>;
}

function RangeControl({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  return <label className="range-control"><span><b>{label}</b><em>{value}{label === 'Columns' || label === 'Rows' ? '' : ' px'}</em></span><input aria-label={`${label} slider`} type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /><input className="range-control__number" aria-label={label} type="number" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} /></label>;
}

function Toggle({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return <div className="toggle-row"><span>{label}</span><button type="button" aria-pressed={pressed} onClick={onClick}><i /></button></div>;
}
