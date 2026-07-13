import { SYSTEM_RECIPES } from '../data/recipes';
import type { GridConfig } from '../types/grid';

export function RecipePicker({ onApply }: { onApply: (patch: Partial<GridConfig>) => void }) {
  return <section className="recipe-picker"><p className="eyebrow">Professional systems</p><div>{SYSTEM_RECIPES.map((recipe) => <button type="button" key={recipe.id} onClick={() => onApply(recipe.patch)}><b>{recipe.name}</b><span>{recipe.description}</span></button>)}</div></section>;
}
