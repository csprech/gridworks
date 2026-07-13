import { useState } from 'react';
import { FormatLibrary } from './components/FormatLibrary';
import { Editor } from './components/Editor';
import { getPreset } from './data/presets';
import { createProject, type Project } from './state/project';
import type { FormatPreset } from './types/grid';

export default function App() {
  const [project, setProject] = useState<Project | null>(() => {
    try { return JSON.parse(window.localStorage?.getItem('gridworks-project') ?? 'null') as Project | null; } catch { return null; }
  });
  const openPreset = (preset: FormatPreset) => setProject(createProject(preset));
  const openCustom = (width: number, height: number) => openPreset({ ...getPreset('web-desktop')!, id: 'custom', name: 'Custom canvas', width, height });
  return project ? <Editor initialProject={project} onExit={() => setProject(null)} /> : <main className="app-shell"><FormatLibrary onSelect={openPreset} onCustom={openCustom} /></main>;
}
