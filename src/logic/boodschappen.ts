import { SUGGESTIES } from '../data/suggesties';
import type { Categorie, Eenheid } from '../domain/types';

export interface Boodschap {
  id: string;
  naam: string;
  eenheid: Eenheid;
  categorie: Categorie;
  /** Hoeveelheid per herkomst (recept-id of 'zelf'), zodat hetzelfde recept niet dubbel telt. */
  bronnen: Record<string, number>;
  klaar: boolean;
}

export const totaal = (b: Boodschap) => {
  const som = Object.values(b.bronnen).reduce((a, n) => a + n, 0);
  return b.eenheid === 'stuk' ? Math.ceil(som) : Math.round(som * 10) / 10;
};

export function voegToe(lijst: Boodschap[], naam: string, hoeveelheid: number, eenheid: Eenheid, bron = 'zelf'): Boodschap[] {
  const schoon = naam.trim();
  if (!schoon || !(hoeveelheid > 0)) return lijst;
  const bestaand = lijst.find(b => !b.klaar && b.naam.toLowerCase() === schoon.toLowerCase() && b.eenheid === eenheid);
  if (bestaand) {
    const n = bron === 'zelf' ? (bestaand.bronnen.zelf ?? 0) + hoeveelheid : hoeveelheid;
    return lijst.map(b => (b === bestaand ? { ...b, bronnen: { ...b.bronnen, [bron]: n } } : b));
  }
  const categorie = SUGGESTIES.find(s => s.naam === schoon.toLowerCase())?.categorie ?? 'Overige';
  return [...lijst, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, naam: schoon, eenheid, categorie, bronnen: { [bron]: hoeveelheid }, klaar: false }];
}

export const getal = (n: number) => n.toLocaleString('nl-BE', { maximumFractionDigits: 1 });
