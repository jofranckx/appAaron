import { pastBijDieet } from '../domain/allergenen';
import type { Resultaat } from '../domain/matching';

export const FILTERS = [
  ['snel', 'Snel klaar'], ['alles', 'Alles in huis'], ['restjes', 'Meeste restjes'],
  ['vega', 'Vegetarisch'], ['budget', 'Budget'], ['favoriet', 'Favorieten'],
] as const;
export type Filter = (typeof FILTERS)[number][0];
export const SNEL_MINUTEN = 20;

export function pastBijFilters(r: Resultaat, actief: Filter[], favorieten: string[]): boolean {
  return actief.every(f =>
    f === 'snel' ? r.recept.minuten <= SNEL_MINUTEN :
    f === 'alles' ? r.ontbrekend.length === 0 :
    f === 'vega' ? pastBijDieet(r.recept, { allergenen: [], dieet: ['vegetarisch'] }) :
    f === 'budget' ? r.recept.budget :
    f === 'favoriet' ? favorieten.includes(r.recept.id) :
    true); // 'restjes' verandert alleen de volgorde
}
