import { useReducer } from 'react';
import { Artboard } from './Artboard';
import { Inspector } from './Inspector';
import type { Project } from '../state/project';
import { projectReducer } from '../state/project';

export function Editor({ initialProject, onExit }: { initialProject: Project; onExit: () => void }) {
  const [project, dispatch] = useReducer(projectReducer, initialProject);
  return (
    <main className="editor-shell">
      <header className="editor-topbar"><button type="button" className="wordmark" onClick={onExit}>GRIDWORKS</button><input aria-label="Project name" value={project.name} onChange={(event) => dispatch({ type: 'set-name', name: event.target.value })} /><div><span>{project.grid.width} × {project.grid.height}</span><button type="button" className="button button--primary">Export system</button></div></header>
      <div className="editor-layout">
        <Inspector grid={project.grid} onChange={(patch) => dispatch({ type: 'set-grid', patch })} />
        <section className="canvas-stage"><div className="stage-label"><span>ARTBOARD / 01</span><span>{project.grid.showColumns ? 'GUIDES ON' : 'GUIDES OFF'}</span></div><Artboard grid={project.grid} elements={project.elements} selectedElementId={project.selectedElementId} onSelect={(id) => dispatch({ type: 'select-element', id })} /></section>
      </div>
    </main>
  );
}
