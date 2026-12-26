import { zoekIngredient } from './ingredienten';
import type { Allergeen, Profiel, Recept } from './types';

export const ALLERGEEN_NAMEN: Record<Allergeen, string> = {
  gluten: 'Glutenbevattende granen', schaaldieren: 'Schaaldieren', eieren: 'Eieren', vis: 'Vis', pinda: "Pinda's", soja: 'Soja', melk: 'Melk',
  noten: 'Noten', selderij: 'Selderij', mosterd: 'Mosterd', sesam: 'Sesam', sulfiet: 'Zwaveldioxide en sulfieten', lupine: 'Lupine', weekdieren: 'Weekdieren',
};

/** Allergieën plus wat uit intoleranties volgt. Lactose wordt voorzichtig behandeld als alle melk. */
export function teVermijden(profiel: Profiel): Allergeen[] {
  const uit = (profiel.intoleranties ?? []).map((i): Allergeen => (i === 'lactose' ? 'melk' : 'gluten'));
  return [...new Set([...profiel.allergenen, ...uit])];
}

export type Status = 'groen' | 'oranje' | 'rood';
export interface Controle { status: Status; redenen: string[] }

export const DISCLAIMER = 'Geen garantie op veiligheid. Controleer altijd de etiketten en let op kruisbesmetting.';

/** Controleert ALLE ingrediënten, ook de vervangers. Elk (ook AI-)recept moet hierlangs. */
export function controleer(recept: Recept, profiel: Profiel): Controle {
  const rood: string[] = [], oranje: string[] = [];
  const vermijden = teVermijden(profiel);
  const ids = recept.ingredienten.flatMap(r => [r.id, ...(r.vervangers ?? [])]);
  for (const id of ids) {
    const info = zoekIngredient(id);
    if (!info) { oranje.push(`Onbekend ingrediënt: ${id}`); continue; }
    for (const a of vermijden) {
      if (info.allergenen.includes(a)) rood.push(`${info.naam} bevat ${ALLERGEEN_NAMEN[a].toLowerCase()}`);
      else if (info.kanBevatten?.includes(a)) oranje.push(`${info.naam} kan ${ALLERGEEN_NAMEN[a].toLowerCase()} bevatten`);
    }
    if (vermijden.length && info.etiketNodig) oranje.push(`Controleer het etiket van ${info.naam}`);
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
      dieet === 'koolhydraatarm' ? !info?.koolhydraatrijk : dieet === 'veganistisch' ? !d : dieet === 'vegetarisch' ? d !== 'vlees' && d !== 'vis' : d !== 'vlees');
  });
}
