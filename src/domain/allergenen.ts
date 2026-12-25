import { zoekIngredient } from './ingredienten';
import type { Profiel, Recept } from './types';

export type Status = 'groen' | 'oranje' | 'rood';
export interface Controle { status: Status; redenen: string[] }

export const DISCLAIMER = 'Geen garantie op veiligheid. Controleer altijd de etiketten en let op kruisbesmetting.';

/** Controleert ALLE ingrediënten, ook de vervangers. Elk (ook AI-)recept moet hierlangs. */
export function controleer(recept: Recept, profiel: Profiel): Controle {
  const rood: string[] = [], oranje: string[] = [];
  const ids = recept.ingredienten.flatMap(r => [r.id, ...(r.vervangers ?? [])]);
  for (const id of ids) {
    const info = zoekIngredient(id);
    if (!info) { oranje.push(`Onbekend ingrediënt: ${id}`); continue; }
    for (const a of profiel.allergenen) {
      if (info.allergenen.includes(a)) rood.push(`${info.naam} bevat ${a}`);
      else if (info.kanBevatten?.includes(a)) oranje.push(`${info.naam} kan ${a} bevatten`);
    }
    if (profiel.allergenen.length && info.etiketNodig) oranje.push(`Controleer het etiket van ${info.naam}`);
  }
  if (rood.length) return { status: 'rood', redenen: rood };
  if (oranje.length) return { status: 'oranje', redenen: oranje };
  return { status: 'groen', redenen: [] };
}

export function pastBijDieet(recept: Recept, profiel: Profiel): boolean {
  return recept.ingredienten.every(r => {
    const info = zoekIngredient(r.id);
    if (profiel.dieet.length && !info) return false;
    const d = info?.dierlijk;
    return profiel.dieet.every(dieet =>
      dieet === 'veganistisch' ? !d : dieet === 'vegetarisch' ? d !== 'vlees' && d !== 'vis' : d !== 'vlees');
  });
}
