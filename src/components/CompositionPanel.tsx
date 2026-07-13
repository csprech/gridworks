import { useRef } from 'react';
import type { CanvasElement, TextElement } from '../types/grid';

type Props = { elements: CanvasElement[]; selectedId: string | null; onAdd: (element: CanvasElement) => void; onSelect: (id: string) => void; onUpdate: (id: string, patch: Partial<CanvasElement>) => void; onRemove: (id: string) => void };

export function CompositionPanel({ elements, selectedId, onAdd, onSelect, onUpdate, onRemove }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);
  const selected = elements.find((element) => element.id === selectedId);
  const addText = () => onAdd({ id: crypto.randomUUID(), type: 'text', content: 'New headline', x: 120, y: 170, width: 650, height: 190, fontSize: 104, fontWeight: 800, color: '#111214', tracking: -0.08, lineHeight: 0.8, align: 'left' });
  const addShape = () => onAdd({ id: crypto.randomUUID(), type: 'shape', x: 820, y: 160, width: 280, height: 330, fill: '#315dd2', radius: 0 });
  const addImage = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onAdd({ id: crypto.randomUUID(), type: 'image', src: String(reader.result), alt: file.name, x: 820, y: 160, width: 280, height: 330, fit: 'cover', opacity: 1 });
    reader.readAsDataURL(file);
  };

  return <aside className="composition-panel"><div className="panel-heading"><span>Composition</span><b>{elements.length}</b></div><div className="composition-actions"><button type="button" onClick={addText}>Add text</button><button type="button" onClick={() => fileInput.current?.click()}>Upload image</button><button type="button" onClick={addShape}>Add shape</button><input ref={fileInput} className="visually-hidden" aria-label="Image file" type="file" accept="image/*" onChange={(event) => addImage(event.target.files?.[0])} /></div><div className="layer-list">{elements.length === 0 ? <p className="empty-note">Add a layer to start composing.</p> : [...elements].reverse().map((element) => <div key={element.id} className={selectedId === element.id ? 'layer-row layer-row--selected' : 'layer-row'}><button type="button" onClick={() => onSelect(element.id)}>{element.type === 'text' ? element.content : element.type === 'image' ? element.alt : 'Shape'}</button><button type="button" aria-label={`Delete ${element.type}`} onClick={() => onRemove(element.id)}>×</button></div>)}</div>{selected && <Properties element={selected} onUpdate={onUpdate} />}</aside>;
}

function Properties({ element, onUpdate }: { element: CanvasElement; onUpdate: Props['onUpdate'] }) {
  const number = (key: string, value: string) => onUpdate(element.id, { [key]: Number(value) });
  return <div className="properties"><div className="panel-heading"><span>{element.type} properties</span></div>{element.type === 'text' && <><label className="property-field"><span>Content</span><textarea aria-label="Content" value={element.content} onChange={(event) => onUpdate(element.id, { content: event.target.value })} /></label><label className="property-field"><span>Size</span><input aria-label="Text size" type="number" value={element.fontSize} onChange={(event) => number('fontSize', event.target.value)} /></label><label className="property-field"><span>Color</span><input aria-label="Text color" type="color" value={element.color} onChange={(event) => onUpdate(element.id, { color: event.target.value })} /></label></>}{element.type === 'image' && <label className="property-field"><span>Image fit</span><select aria-label="Image fit" value={element.fit} onChange={(event) => onUpdate(element.id, { fit: event.target.value as 'cover' | 'contain' })}><option value="cover">Cover</option><option value="contain">Contain</option></select></label>}<div className="position-grid"><Field label="X" value={element.x} onChange={(value) => number('x', value)} /><Field label="Y" value={element.y} onChange={(value) => number('y', value)} /><Field label="W" value={element.width} onChange={(value) => number('width', value)} /><Field label="H" value={element.height} onChange={(value) => number('height', value)} /></div></div>;
}
function Field({ label, value, onChange }: { label: string; value: number; onChange: (value: string) => void }) { return <label className="property-field"><span>{label}</span><input aria-label={label} type="number" value={value} onChange={(event) => onChange(event.target.value)} /></label>; }
