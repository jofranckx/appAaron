/** Enige plek die met opslag praat, zodat later een online database kan worden ingeplugd. */
import type { VoorraadItem } from '../domain/types';

const SLEUTEL = 'frigochef.voorraad.v1';
type Store = Pick<Storage, 'getItem' | 'setItem'>;
const geldig = (x: any): x is VoorraadItem =>
  !!x && typeof x.id === 'string' && typeof x.naam === 'string' && typeof x.hoeveelheid === 'number' &&
  typeof x.eenheid === 'string' && typeof x.locatie === 'string';

export function laadVoorraad(store?: Store): VoorraadItem[] {
  try {
    const s = store ?? localStorage;
    const tekst = s.getItem(SLEUTEL);
    if (!tekst) return [];
    try {
      const data = JSON.parse(tekst);
      if (Array.isArray(data) && data.every(geldig)) return data;
    } catch { /* hieronder bewaren */ }
    s.setItem(SLEUTEL + '.reservekopie', tekst); // beschadigde gegevens niet verliezen
    return [];
  } catch { return []; }
}

export function bewaarVoorraad(items: VoorraadItem[], store?: Store): boolean {
  try { (store ?? localStorage).setItem(SLEUTEL, JSON.stringify(items)); return true; }
  catch { return false; }
}

const FAVORIETEN = 'frigochef.favorieten.v1';

export function laadFavorieten(store?: Store): string[] {
  try {
    const data = JSON.parse((store ?? localStorage).getItem(FAVORIETEN) ?? '[]');
    return Array.isArray(data) ? data.filter(x => typeof x === 'string') : [];
  } catch { return []; }
}

export function bewaarFavorieten(ids: string[], store?: Store): boolean {
  try { (store ?? localStorage).setItem(FAVORIETEN, JSON.stringify(ids)); return true; }
  catch { return false; }
}
