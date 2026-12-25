import { INGREDIENTEN } from '../data/ingredienten';
import type { IngredientInfo } from './types';

const normaliseer = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

/** Alleen exacte naam of alias: gokken is bij allergenen te riskant. */
export function zoekIngredient(naamOfId: string): IngredientInfo | undefined {
  const n = normaliseer(naamOfId);
  return INGREDIENTEN.find(i => i.id === n || i.naam === n || i.aliassen.includes(n));
}
