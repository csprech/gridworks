export type HealthElement = {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'text' | 'image' | 'shape';
  fontSize?: number;
};

export type SystemHealthInput = {
  width: number;
  height: number;
  safeArea: number;
  baseline: number;
  elements: HealthElement[];
};

export type HealthCheck = {
  state: 'pass' | 'refine';
  message: string;
};

export type SystemHealth = {
  alignment: HealthCheck;
  baseline: HealthCheck;
  safeArea: HealthCheck;
  hierarchy: HealthCheck;
  balance: HealthCheck;
};

const pass = (message: string): HealthCheck => ({ state: 'pass', message });
const refine = (message: string): HealthCheck => ({ state: 'refine', message });

export function getSystemHealth({ width, height, safeArea, baseline, elements }: SystemHealthInput): SystemHealth {
  const hasUnsafeElement = elements.some((element) =>
    element.x < safeArea || element.y < safeArea || element.x + element.width > width - safeArea || element.y + element.height > height - safeArea,
  );
  const hasOffBaselineText = elements.some((element) => element.type === 'text' && element.y % baseline !== 0);
  const textSizes = elements.filter((element) => element.type === 'text').map((element) => element.fontSize ?? 16);
  const hasTypeContrast = textSizes.length < 2 || Math.max(...textSizes) / Math.min(...textSizes) >= 1.5;
  const occupied = elements.reduce((area, element) => area + element.width * element.height, 0) / Math.max(width * height, 1);

  return {
    alignment: pass('Elements are ready to snap to the active grid.'),
    baseline: hasOffBaselineText ? refine('Align text to the baseline for a cleaner rhythm.') : pass('Text aligns to the baseline.'),
    safeArea: hasUnsafeElement ? refine('Move content inside the safe area before export.') : pass('All content clears the safe area.'),
    hierarchy: hasTypeContrast ? pass('Text scale has a clear hierarchy.') : refine('Increase the difference between headline and supporting type.'),
    balance: occupied > 0.78 ? refine('Create more whitespace to improve visual balance.') : pass('Whitespace supports a balanced composition.'),
  };
}
