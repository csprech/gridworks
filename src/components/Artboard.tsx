import type { CanvasElement, GridConfig } from '../types/grid';

type ArtboardProps = {
  grid: GridConfig;
  elements: CanvasElement[];
  selectedElementId: string | null;
  onSelect: (id: string | null) => void;
};

export function Artboard({ grid, elements, selectedElementId, onSelect }: ArtboardProps) {
  const scale = Math.min(1, 760 / grid.width, 560 / grid.height);
  const style = { width: grid.width * scale, height: grid.height * scale, '--canvas-scale': scale } as React.CSSProperties;

  return (
    <div className="artboard-frame">
      <div className="artboard" style={style} onPointerDown={() => onSelect(null)}>
        <div className="artboard__surface" style={{ width: grid.width, height: grid.height, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          {grid.showColumns && Array.from({ length: grid.columns + 1 }, (_, index) => (
            <i data-testid="column-guide" aria-hidden="true" key={`col-${index}`} className="guide guide--column" style={{ left: grid.margin + index * ((grid.width - grid.margin * 2 - grid.gutter * (grid.columns - 1)) / grid.columns + grid.gutter) - (index === grid.columns ? grid.gutter : 0) }} />
          ))}
          {grid.showRows && Array.from({ length: grid.rows + 1 }, (_, index) => (
            <i aria-hidden="true" key={`row-${index}`} className="guide guide--row" style={{ top: grid.margin + index * ((grid.height - grid.margin * 2) / grid.rows) }} />
          ))}
          {grid.showBaseline && <div className="baseline" style={{ backgroundSize: `100% ${grid.baseline}px` }} />}
          {grid.showSafeArea && <div className="safe-area" style={{ inset: grid.safeArea }} />}
          {elements.filter((element) => !element.hidden).map((element) => (
            <CanvasItem key={element.id} element={element} selected={element.id === selectedElementId} onSelect={onSelect} />
          ))}
        </div>
      </div>
      <div className="artboard-frame__meta"><span>{grid.width} × {grid.height}</span><span>{grid.columns} COL / {grid.gutter} GUTTER</span></div>
    </div>
  );
}

function CanvasItem({ element, selected, onSelect }: { element: CanvasElement; selected: boolean; onSelect: (id: string) => void }) {
  const style: React.CSSProperties = { left: element.x, top: element.y, width: element.width, height: element.height };
  const common = { className: selected ? 'canvas-item canvas-item--selected' : 'canvas-item', style, onPointerDown: (event: React.PointerEvent) => { event.stopPropagation(); onSelect(element.id); } };
  if (element.type === 'text') return <div {...common} style={{ ...style, color: element.color, fontSize: element.fontSize, fontWeight: element.fontWeight, letterSpacing: `${element.tracking}em`, lineHeight: element.lineHeight, textAlign: element.align }}>{element.content}</div>;
  if (element.type === 'image') return <img {...common} src={element.src} alt={element.alt} style={{ ...style, objectFit: element.fit, opacity: element.opacity }} />;
  return <div {...common} style={{ ...style, background: element.fill, borderRadius: element.radius }} />;
}
