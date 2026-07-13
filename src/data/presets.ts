import type { FormatPreset } from '../types/grid';

export const FORMAT_PRESETS: FormatPreset[] = [
  { id: 'web-desktop', name: 'Desktop Web', category: 'Web', width: 1440, height: 900, columns: 12, rows: 8, margin: 64, gutter: 24 },
  { id: 'web-mobile', name: 'Mobile Web', category: 'Web', width: 390, height: 844, columns: 4, rows: 10, margin: 20, gutter: 12 },
  { id: 'a4-landscape', name: 'A4 Landscape', category: 'Print', width: 1123, height: 794, columns: 8, rows: 6, margin: 56, gutter: 18 },
  { id: 'poster-a2', name: 'A2 Poster', category: 'Print', width: 1748, height: 2480, columns: 8, rows: 12, margin: 96, gutter: 24 },
  { id: 'presentation', name: 'Presentation 16:9', category: 'Presentation', width: 1920, height: 1080, columns: 12, rows: 8, margin: 80, gutter: 28 },
  { id: 'instagram-portrait', name: 'Instagram Portrait', category: 'Social', width: 1080, height: 1350, columns: 6, rows: 8, margin: 64, gutter: 20 },
  { id: 'instagram-square', name: 'Instagram Square', category: 'Social', width: 1080, height: 1080, columns: 6, rows: 6, margin: 64, gutter: 20 },
  { id: 'tiktok-vertical', name: 'TikTok Vertical', category: 'Social', width: 1080, height: 1920, columns: 6, rows: 12, margin: 64, gutter: 20 },
  { id: 'linkedin-landscape', name: 'LinkedIn Landscape', category: 'Social', width: 1200, height: 627, columns: 8, rows: 5, margin: 56, gutter: 20 },
];

export const getPreset = (id: string) => FORMAT_PRESETS.find((preset) => preset.id === id);
