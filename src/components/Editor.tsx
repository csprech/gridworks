import { useEffect, useReducer } from 'react';
import { Artboard } from './Artboard';
import { Inspector } from './Inspector';
import { CompositionPanel } from './CompositionPanel';
import { RecipePicker } from './RecipePicker';
import { SystemHealth } from './SystemHealth';
import { getSystemHealth } from '../lib/quality';
import { downloadFile, toCssTokens, toGridSvg } from '../lib/exporters';
import type { Project } from '../state/project';
import { projectReducer } from '../state/project';

export function Editor({ initialProject, onExit }: { initialProject: Project; onExit: () => void }) {
  const [project, dispatch] = useReducer(projectReducer, initialProject);
  const health = getSystemHealth({ width: project.grid.width, height: project.grid.height, safeArea: project.grid.safeArea, baseline: project.grid.baseline, elements: project.elements });
  useEffect(() => {
    try { window.localStorage?.setItem('gridworks-project', JSON.stringify(project)); } catch { /* local drafts are optional */ }
  }, [project]);
  return (
    <main className="editor-shell">
      <header className="editor-topbar"><button type="button" className="wordmark" onClick={onExit}>GRIDWORKS</button><input aria-label="Project name" value={project.name} onChange={(event) => dispatch({ type: 'set-name', name: event.target.value })} /><div><span>{project.grid.width} × {project.grid.height}</span><button type="button" className="button" onClick={() => downloadFile(`${project.name}.json`, JSON.stringify(project, null, 2), 'application/json')}>Save</button><button type="button" className="button" onClick={() => downloadFile(`${project.name}.css`, toCssTokens(project.grid), 'text/css')}>CSS</button><button type="button" className="button button--primary" onClick={() => downloadFile(`${project.name}-grid.svg`, toGridSvg(project.grid), 'image/svg+xml')}>Export SVG</button></div></header>
      <div className="editor-layout">
        <Inspector grid={project.grid} onChange={(patch) => dispatch({ type: 'set-grid', patch })} />
        <section className="canvas-stage"><div className="stage-label"><span>ARTBOARD / 01</span><span>{project.grid.showColumns ? 'GUIDES ON' : 'GUIDES OFF'}</span></div><Artboard grid={project.grid} elements={project.elements} selectedElementId={project.selectedElementId} onSelect={(id) => dispatch({ type: 'select-element', id })} /></section>
        <aside className="right-sidebar"><CompositionPanel elements={project.elements} selectedId={project.selectedElementId} onAdd={(element) => dispatch({ type: 'add-element', element })} onSelect={(id) => dispatch({ type: 'select-element', id })} onUpdate={(id, patch) => dispatch({ type: 'update-element', id, patch })} onRemove={(id) => dispatch({ type: 'remove-element', id })} /><RecipePicker onApply={(patch) => dispatch({ type: 'set-grid', patch })} /><SystemHealth health={health} /></aside>
      </div>
    </main>
  );
}
