import { useMemo, useState } from 'react';
import { FORMAT_PRESETS } from '../data/presets';
import type { FormatCategory, FormatPreset } from '../types/grid';

type FormatLibraryProps = { onSelect: (preset: FormatPreset) => void; onCustom?: (width: number, height: number) => void };

const categories: Array<FormatCategory | 'All'> = ['All', 'Web', 'Print', 'Presentation', 'Social'];

export function FormatLibrary({ onSelect, onCustom }: FormatLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<FormatCategory | 'All'>('All');
  const [width, setWidth] = useState(1440);
  const [height, setHeight] = useState(900);
  const presets = useMemo(() => activeCategory === 'All' ? FORMAT_PRESETS : FORMAT_PRESETS.filter((preset) => preset.category === activeCategory), [activeCategory]);

  return (
    <section className="library">
      <header className="library__header">
        <div>
          <p className="eyebrow">Gridworks / 001</p>
          <h1>Start with a format.<br />Make it yours.</h1>
        </div>
        <p className="library__lede">A system studio for web, print, slides, social, and every custom canvas in between.</p>
      </header>

      <div className="library__controls" aria-label="Format categories">
        {categories.map((category) => (
          <button className={activeCategory === category ? 'chip chip--active' : 'chip'} type="button" key={category} onClick={() => setActiveCategory(category)}>{category}</button>
        ))}
      </div>

      <div className="preset-grid">
        {presets.map((preset, index) => (
          <button className={`preset-card preset-card--${index % 4}`} type="button" key={preset.id} onClick={() => onSelect(preset)}>
            <span className="preset-card__meta">{preset.category} / {String(index + 1).padStart(2, '0')}</span>
            <span className="preset-card__name">{preset.name}</span>
            <span className="preset-card__grid">{preset.columns} × {preset.rows}<i /></span>
            <span className="preset-card__size">{preset.width} × {preset.height}</span>
          </button>
        ))}
      </div>

      <form className="custom-canvas" onSubmit={(event) => { event.preventDefault(); onCustom?.(width, height); }}>
        <div><p className="eyebrow">Blank system</p><h2>Create a custom canvas.</h2></div>
        <label>Width<input aria-label="Canvas width" type="number" min="64" value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label>
        <span className="dimension-mark">×</span>
        <label>Height<input aria-label="Canvas height" type="number" min="64" value={height} onChange={(event) => setHeight(Number(event.target.value))} /></label>
        <button className="button button--primary" type="submit">Create canvas</button>
      </form>
    </section>
  );
}
