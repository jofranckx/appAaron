import { BINNENKORT_DAGEN, dagenTot } from '../domain/matching';
import type { VoorraadItem } from '../domain/types';

/** Vandaag in de lokale tijdzone (niet UTC), als JJJJ-MM-DD. */
export function vandaag(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export type Versheid = 'vervallen' | 'binnenkort' | 'goed' | 'onbekend';
export function versheid(item: VoorraadItem, nu: string): Versheid {
  if (!item.vervaldatum) return 'onbekend';
  const d = dagenTot(item.vervaldatum, nu);
  return d < 0 ? 'vervallen' : d <= BINNENKORT_DAGEN ? 'binnenkort' : 'goed';
}
export function vervalTekst(item: VoorraadItem, nu: string): string {
  if (!item.vervaldatum) return 'geen vervaldatum';
  const d = dagenTot(item.vervaldatum, nu);
  if (d < 0) return 'vervallen';
  if (d === 0) return 'vervalt vandaag';
  return d === 1 ? 'vervalt morgen' : `nog ${d} dagen`;
}
export const opVervaldatum = (a: VoorraadItem, b: VoorraadItem) =>
  (a.vervaldatum ?? '9999').localeCompare(b.vervaldatum ?? '9999') || a.naam.localeCompare(b.naam, 'nl');
