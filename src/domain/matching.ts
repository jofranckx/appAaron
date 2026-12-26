import { controleer, pastBijDieet, type Controle } from './allergenen';
import { zoekIngredient } from './ingredienten';
import type { Eenheid, Profiel, Recept, ReceptIngredient, VoorraadItem } from './types';

const BASIS: Record<Eenheid, [string, number]> = {
  g: ['massa', 1], kg: ['massa', 1000], ml: ['volume', 1], l: ['volume', 1000],
  el: ['volume', 15], tl: ['volume', 5], stuk: ['stuk', 1],
};
export const BINNENKORT_DAGEN = 3;

export const dagenTot = (datum: string, vandaag: string) =>
  Math.round((Date.parse(datum) - Date.parse(vandaag)) / 86_400_000);

export interface Resultaat {
  recept: Recept;
  controle: Controle;
  score: number; // percentage benodigde ingrediënten in huis
  ontbrekend: ReceptIngredient[];
  nakijken: string[]; // in huis, maar in een eenheid die niet te vergelijken is
  restjesPunten: number;
}

function analyseer(recept: Recept, voorraad: VoorraadItem[], profiel: Profiel, personen: number, vandaag: string): Resultaat {
  const ontbrekend: ReceptIngredient[] = [], nakijken: string[] = [];
  let restjesPunten = 0;
  for (const nodig of recept.ingredienten) {
    const benodigd = { ...nodig, hoeveelheid: (nodig.hoeveelheid * personen) / recept.personen };
    const ids = [nodig.id, ...(nodig.vervangers ?? [])];
    const items = voorraad.filter(v => ids.includes(zoekIngredient(v.naam)?.id ?? '') && v.hoeveelheid > 0);
    const [soort, factor] = BASIS[benodigd.eenheid];
    const zelfde = items.filter(v => BASIS[v.eenheid][0] === soort);
    const totaal = zelfde.reduce((som, v) => som + v.hoeveelheid * BASIS[v.eenheid][1], 0);
    if (totaal < benodigd.hoeveelheid * factor) {
      if (items.length > zelfde.length) nakijken.push(nodig.id);
      else { ontbrekend.push({ ...benodigd, hoeveelheid: (benodigd.hoeveelheid * factor - totaal) / factor }); continue; }
    }
    const bijnaOp = items.some(v => v.vervaldatum && dagenTot(v.vervaldatum, vandaag) <= BINNENKORT_DAGEN);
    restjesPunten += bijnaOp ? 3 : 1;
  }
  const n = recept.ingredienten.length;
  return { recept, controle: controleer(recept, profiel), ontbrekend, nakijken, restjesPunten,
    score: Math.round(((n - ontbrekend.length) / n) * 100) };
}

export function watKanIkKoken(recepten: Recept[], voorraad: VoorraadItem[], profiel: Profiel, vandaag: string, personen?: number) {
  // Vervallen producten tellen niet mee.
  const bruikbaar = voorraad.filter(v => !v.vervaldatum || dagenTot(v.vervaldatum, vandaag) >= 0);
  const veilig = recepten
    .map(r => analyseer(r, bruikbaar, profiel, personen ?? r.personen, vandaag))
    .filter(r => r.controle.status !== 'rood' && pastBijDieet(r.recept, profiel));
  const opScore = (a: Resultaat, b: Resultaat) => b.score - a.score || b.restjesPunten - a.restjesPunten;
  return {
    alle: [...veilig].sort(opScore),
    allesInHuis: veilig.filter(r => r.ontbrekend.length === 0).sort(opScore),
    bijna: veilig.filter(r => r.ontbrekend.length >= 1 && r.ontbrekend.length <= 2 && r.restjesPunten > 0).sort(opScore),
    restjes: veilig.filter(r => r.restjesPunten > 0).sort((a, b) => b.restjesPunten - a.restjesPunten || b.score - a.score),
  };
}
