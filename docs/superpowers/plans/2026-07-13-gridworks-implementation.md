# Gridworks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a locally runnable Gridworks editor that creates professional, editable grid-system templates for any canvas and exports them as reusable assets and tokens.

**Architecture:** Use a Vite React TypeScript single-page application. Keep grid calculations, quality checks, project serialization, and export generation as pure modules with Vitest coverage; isolate UI state in the editor screen and render the artwork as a scalable DOM artboard. Browser APIs handle local image files, localStorage persistence, and client-side download.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, native CSS, browser Canvas/SVG APIs.

---

### Task 1: Scaffold the application and shared model

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `src/types/grid.ts`
- Create: `src/data/presets.ts`
- Test: `src/data/presets.test.ts`

- [ ] **Step 1: Bootstrap the test runner without application source code**

Create `package.json`, `vite.config.ts`, and `tsconfig.json` with the `dev`, `build`, and `test` scripts plus Vite, React, TypeScript, Vitest, Testing Library, and jsdom development dependencies. Run `npm install` before adding `src/` application source so the first test can execute as a real red test.

- [ ] **Step 2: Write the failing preset test**

```ts
import { describe, expect, it } from 'vitest';
import { FORMAT_PRESETS, getPreset } from './presets';

describe('format presets', () => {
  it('provides editable dimensions for web, print, and social media', () => {
    expect(FORMAT_PRESETS.map((preset) => preset.category)).toEqual(
      expect.arrayContaining(['Web', 'Print', 'Social']),
    );
    expect(getPreset('instagram-portrait')).toMatchObject({ width: 1080, height: 1350 });
  });
});
```

- [ ] **Step 3: Verify that the test fails because the module is absent**

Run: `npm test -- src/data/presets.test.ts`

Expected: FAIL with `Failed to resolve import "./presets"`.

- [ ] **Step 4: Add the project scaffold, domain types, and preset source**

```ts
// src/types/grid.ts
export type FormatCategory = 'Web' | 'Print' | 'Presentation' | 'Social';
export type FormatPreset = { id: string; name: string; category: FormatCategory; width: number; height: number; columns: number; rows: number; margin: number; gutter: number };
export type GridConfig = { width: number; height: number; columns: number; rows: number; margin: number; gutter: number; baseline: number; safeArea: number; gridColor: string; gridOpacity: number; showColumns: boolean; showRows: boolean; showBaseline: boolean; showSafeArea: boolean; snapToGrid: boolean };
```

```ts
// src/data/presets.ts
import type { FormatPreset } from '../types/grid';
export const FORMAT_PRESETS: FormatPreset[] = [
  { id: 'web-desktop', name: 'Desktop Web', category: 'Web', width: 1440, height: 900, columns: 12, rows: 8, margin: 64, gutter: 24 },
  { id: 'a4-landscape', name: 'A4 Landscape', category: 'Print', width: 1123, height: 794, columns: 8, rows: 6, margin: 56, gutter: 18 },
  { id: 'presentation', name: 'Presentation 16:9', category: 'Presentation', width: 1920, height: 1080, columns: 12, rows: 8, margin: 80, gutter: 28 },
  { id: 'instagram-portrait', name: 'Instagram Portrait', category: 'Social', width: 1080, height: 1350, columns: 6, rows: 8, margin: 64, gutter: 20 },
  { id: 'tiktok-vertical', name: 'TikTok Vertical', category: 'Social', width: 1080, height: 1920, columns: 6, rows: 12, margin: 64, gutter: 20 },
];
export const getPreset = (id: string) => FORMAT_PRESETS.find((preset) => preset.id === id);
```

Configure `package.json` with `dev`, `build`, and `test` scripts, Vite/React/Vitest dependencies, and mount `<App />` from `src/main.tsx`.

- [ ] **Step 5: Run the targeted test and the production build**

Run: `npm test -- src/data/presets.test.ts && npm run build`

Expected: one passing test and a successful Vite build.

- [ ] **Step 6: Commit the scaffold**

```bash
git add package.json vite.config.ts tsconfig.json index.html src
git commit -m "feat: scaffold Gridworks editor"
```

### Task 2: Implement tested grid math and professional quality checks

**Files:**
- Create: `src/lib/grid.ts`
- Create: `src/lib/grid.test.ts`
- Create: `src/lib/quality.ts`
- Create: `src/lib/quality.test.ts`

- [ ] **Step 1: Write failing tests for column geometry and layout advice**

```ts
import { describe, expect, it } from 'vitest';
import { columnWidth, snapValue } from './grid';
import { getSystemHealth } from './quality';

describe('grid geometry', () => {
  it('subtracts margins and gutters before dividing a column system', () => {
    expect(columnWidth({ width: 1440, columns: 12, margin: 64, gutter: 24 })).toBeCloseTo(87.33, 2);
  });
  it('snaps positions to a baseline step', () => expect(snapValue(37, 8)).toBe(40));
});

describe('system health', () => {
  it('flags text that is too close to the safe area', () => {
    expect(getSystemHealth({ safeArea: 64, elements: [{ x: 20, y: 80, width: 200, height: 40, type: 'text' }] }).safeArea.state).toBe('refine');
  });
});
```

- [ ] **Step 2: Verify the tests fail because the helpers do not exist**

Run: `npm test -- src/lib/grid.test.ts src/lib/quality.test.ts`

Expected: FAIL with unresolved module errors.

- [ ] **Step 3: Implement pure geometry and quality functions**

```ts
export const columnWidth = ({ width, columns, margin, gutter }: Pick<GridConfig, 'width' | 'columns' | 'margin' | 'gutter'>) =>
  (width - margin * 2 - gutter * (columns - 1)) / columns;
export const snapValue = (value: number, unit: number) => Math.round(value / unit) * unit;
```

Implement `getSystemHealth` to return named `pass` or `refine` checks for alignment, baseline coverage, safe-area clearance, hierarchy, and visual balance. It must never mutate the editor model.

- [ ] **Step 4: Run the pure-module test suite**

Run: `npm test -- src/lib/grid.test.ts src/lib/quality.test.ts`

Expected: all geometry and quality tests pass.

- [ ] **Step 5: Commit the grid engine**

```bash
git add src/lib src/types/grid.ts
git commit -m "feat: add grid calculations and system health checks"
```

### Task 3: Build the format library and project-state reducer

**Files:**
- Create: `src/state/project.ts`
- Create: `src/state/project.test.ts`
- Create: `src/components/FormatLibrary.tsx`
- Create: `src/components/FormatLibrary.test.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Write failing reducer and library interaction tests**

```tsx
it('creates a project from a selected social preset', () => {
  const next = projectReducer(emptyProject, { type: 'apply-preset', preset: getPreset('instagram-portrait')! });
  expect(next.grid).toMatchObject({ width: 1080, height: 1350, columns: 6 });
});

it('opens the selected preset in the editor', async () => {
  render(<FormatLibrary onSelect={onSelect} />);
  await userEvent.click(screen.getByRole('button', { name: /instagram portrait/i }));
  expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'instagram-portrait' }));
});
```

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- src/state/project.test.ts src/components/FormatLibrary.test.tsx`

Expected: FAIL because the reducer and FormatLibrary are absent.

- [ ] **Step 3: Implement project creation and the responsive format library**

Define `Project` with `name`, `grid`, `elements`, and `selectedElementId`. Use a reducer with `apply-preset`, `set-grid`, `select-element`, `add-element`, `update-element`, `remove-element`, and `replace-project` actions. Render category-filtered preset buttons plus width/height fields and a Create custom canvas action. On selection, create the project and render the editor screen.

- [ ] **Step 4: Run the focused tests**

Run: `npm test -- src/state/project.test.ts src/components/FormatLibrary.test.tsx`

Expected: reducer and format-library interactions pass.

- [ ] **Step 5: Commit the entry flow**

```bash
git add src/state src/components/FormatLibrary.tsx src/components/FormatLibrary.test.tsx src/App.tsx src/styles.css
git commit -m "feat: add format library and editable canvas setup"
```

### Task 4: Render the artboard and inspector controls

**Files:**
- Create: `src/components/Artboard.tsx`
- Create: `src/components/Inspector.tsx`
- Create: `src/components/Editor.tsx`
- Create: `src/components/Inspector.test.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Write a failing inspector-to-artboard test**

```tsx
it('updates visible column guides when the columns input changes', async () => {
  render(<Editor initialProject={desktopProject} />);
  await userEvent.clear(screen.getByLabelText(/columns/i));
  await userEvent.type(screen.getByLabelText(/columns/i), '8');
  expect(screen.getAllByTestId('column-guide')).toHaveLength(9);
});
```

- [ ] **Step 2: Verify the test fails**

Run: `npm test -- src/components/Inspector.test.tsx`

Expected: FAIL because the editor components are absent.

- [ ] **Step 3: Implement the scalable artboard and grouped inspector**

Render column, row, baseline, and safe-area guides with CSS overlays derived from `GridConfig`. The inspector must expose labelled range plus numeric controls for dimensions, columns, rows, margins, gutters, baseline, guide opacity, and safe-area inset. Add labelled switches for column, row, baseline, safe-area, and snap overlays. Use `aria-pressed` for toggles and persist values through the project reducer.

- [ ] **Step 4: Run the component test and build**

Run: `npm test -- src/components/Inspector.test.tsx && npm run build`

Expected: inspector interaction passes and the app builds.

- [ ] **Step 5: Commit the core editor**

```bash
git add src/components/Artboard.tsx src/components/Inspector.tsx src/components/Editor.tsx src/components/Inspector.test.tsx src/styles.css
git commit -m "feat: add live grid workbench"
```

### Task 5: Add editable text, user images, and layers

**Files:**
- Create: `src/components/LayersPanel.tsx`
- Create: `src/components/PropertiesPanel.tsx`
- Create: `src/components/CompositionToolbar.tsx`
- Create: `src/components/CompositionToolbar.test.tsx`
- Modify: `src/types/grid.ts`
- Modify: `src/components/Artboard.tsx`
- Modify: `src/components/Editor.tsx`

- [ ] **Step 1: Write failing composition interaction tests**

```tsx
it('adds an editable text block to the selected artboard', async () => {
  render(<Editor initialProject={desktopProject} />);
  await userEvent.click(screen.getByRole('button', { name: /add text/i }));
  expect(screen.getByText(/new headline/i)).toBeVisible();
});

it('updates the selected headline from the content property', async () => {
  render(<Editor initialProject={projectWithText} />);
  await userEvent.clear(screen.getByLabelText(/content/i));
  await userEvent.type(screen.getByLabelText(/content/i), 'Grid systems');
  expect(screen.getByText('Grid systems')).toBeVisible();
});
```

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- src/components/CompositionToolbar.test.tsx`

Expected: FAIL because composition components are absent.

- [ ] **Step 3: Implement elements, editing, and image upload**

Define discriminated `TextElement`, `ImageElement`, and `ShapeElement` types. Add buttons to create a selected text, image, or shape element. Use an accessible `<input type="file" accept="image/*">` to read images with `FileReader.readAsDataURL`; write the resulting URL to the selected image element. Provide layers for select/reorder/show/hide/delete and a properties panel for text content, font, size, weight, tracking, line height, colors, position, and size. Artboard pointer dragging must snap to baseline and grid increments when snap is enabled; numeric position/size fields provide an equivalent keyboard path.

- [ ] **Step 4: Run the composition test suite**

Run: `npm test -- src/components/CompositionToolbar.test.tsx`

Expected: text creation and property editing pass.

- [ ] **Step 5: Commit editable composition**

```bash
git add src/components src/types/grid.ts
git commit -m "feat: add editable text images and layers"
```

### Task 6: Add template recipes, variants, and system health feedback

**Files:**
- Create: `src/data/recipes.ts`
- Create: `src/components/RecipePicker.tsx`
- Create: `src/components/SystemHealth.tsx`
- Create: `src/components/SystemHealth.test.tsx`
- Modify: `src/state/project.ts`
- Modify: `src/components/Editor.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Write failing recipe and health-display tests**

```tsx
it('applies the Editorial 8 recipe to the current project', async () => {
  render(<Editor initialProject={desktopProject} />);
  await userEvent.click(screen.getByRole('button', { name: /editorial 8/i }));
  expect(screen.getByLabelText(/columns/i)).toHaveValue(8);
});

it('shows an actionable safe-area refinement', () => {
  render(<SystemHealth health={unsafeHealth} />);
  expect(screen.getByText(/move content inside the safe area/i)).toBeVisible();
});
```

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- src/components/SystemHealth.test.tsx`

Expected: FAIL because the recipe and health components are absent.

- [ ] **Step 3: Implement professional recipes and non-destructive variations**

Create editable `Editorial 8`, `Modular 12`, and `Social 6` recipe data. Applying a recipe updates only the grid/style tokens; it does not delete content. System Health reads the current project through `getSystemHealth` and shows pass/refine rows with specific guidance. Add a Generate variations control that creates three deterministic preview configurations using different text/image column spans and whitespace distributions; clicking a variation applies it only after the user chooses it.

- [ ] **Step 4: Run the recipe and health tests**

Run: `npm test -- src/components/SystemHealth.test.tsx src/lib/quality.test.ts`

Expected: all recipe, feedback, and quality tests pass.

- [ ] **Step 5: Commit the quality assistant**

```bash
git add src/data/recipes.ts src/components/RecipePicker.tsx src/components/SystemHealth.tsx src/components/SystemHealth.test.tsx src/state/project.ts src/components/Editor.tsx src/styles.css
git commit -m "feat: add professional recipes and quality feedback"
```

### Task 7: Persist projects and export portable results

**Files:**
- Create: `src/lib/projectFile.ts`
- Create: `src/lib/projectFile.test.ts`
- Create: `src/lib/exporters.ts`
- Create: `src/lib/exporters.test.ts`
- Create: `src/components/ExportPanel.tsx`
- Create: `src/components/ExportPanel.test.tsx`
- Modify: `src/components/Editor.tsx`

- [ ] **Step 1: Write failing serialization and token-export tests**

```ts
it('round-trips a saved project without dropping grid tokens', () => {
  expect(parseProject(serializeProject(desktopProject)).grid).toEqual(desktopProject.grid);
});

it('exports CSS variables for the active system', () => {
  expect(toCssTokens(desktopProject.grid)).toContain('--grid-columns: 12;');
});
```

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- src/lib/projectFile.test.ts src/lib/exporters.test.ts`

Expected: FAIL because persistence and export helpers are absent.

- [ ] **Step 3: Implement local persistence and download actions**

Implement schema-checked project serialization and parsing. Save the active project to `localStorage` after reducer changes and restore it at application load. Build CSS and JSON token text plus an SVG grid overlay from `GridConfig`. `ExportPanel` must use Blob/Object URL downloads and expose labelled buttons for Project JSON, Grid SVG, CSS Tokens, and PNG. If browser canvas export rejects a cross-origin source, show a visible inline message directing the user to replace that image or use SVG/token export.

- [ ] **Step 4: Run persistence/export tests and production build**

Run: `npm test -- src/lib/projectFile.test.ts src/lib/exporters.test.ts src/components/ExportPanel.test.tsx && npm run build`

Expected: persistence/export tests pass and Vite build succeeds.

- [ ] **Step 5: Commit persistence and exports**

```bash
git add src/lib src/components/ExportPanel.tsx src/components/ExportPanel.test.tsx src/components/Editor.tsx
git commit -m "feat: add project persistence and exports"
```

### Task 8: Finish responsive polish and verify the workflow end-to-end

**Files:**
- Modify: `src/styles.css`
- Modify: `README.md`

- [ ] **Step 1: Write a failing responsive control-access test**

```tsx
it('keeps the inspector available on a compact viewport', () => {
  render(<Editor initialProject={desktopProject} />);
  expect(screen.getByRole('button', { name: /grid settings/i })).toBeVisible();
});
```

- [ ] **Step 2: Verify the test fails because the compact control is absent**

Run: `npm test -- src/components/Inspector.test.tsx`

Expected: FAIL with no Grid settings button found.

- [ ] **Step 3: Add compact inspector behavior and documentation**

At widths below 900px, collapse the desktop inspector into an accessible Grid settings disclosure without hiding any control. Add consistent focus rings, touch targets of at least 44px for key actions, and `prefers-reduced-motion` safeguards. Write README setup, test, build, and feature documentation.

- [ ] **Step 4: Run the complete verification suite**

Run: `npm test && npm run build`

Expected: all tests pass and the production build completes with exit code 0.

- [ ] **Step 5: Run manual browser verification**

Run: `npm run dev`

Verify: create a custom 1080×1350 canvas; apply Social 6; adjust a grid slider; add/edit text; upload a local image; inspect System Health; save/reload; download CSS and SVG; repeat at mobile width.

- [ ] **Step 6: Commit final polish**

```bash
git add src/styles.css README.md
git commit -m "docs: complete Gridworks workflow"
```

## Self-review

- Spec coverage: Tasks 1–3 cover format selection/custom dimensions; Task 4 covers live grid controls; Task 5 covers editable content; Task 6 covers professional recipes and quality assistance; Task 7 covers adaptation-ready persistence and exports; Task 8 covers accessibility and full workflow verification.
- Placeholder scan: no deferred requirements or unbounded implementation steps remain.
- Type consistency: `GridConfig`, `Project`, and project reducer actions are introduced before their dependent components; token and exporter functions use the same `GridConfig` shape.
