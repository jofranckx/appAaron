/** Enige plek die met opslag praat, zodat later een online database kan worden ingeplugd. */
import type { Boodschap } from '../logic/boodschappen';
import { ALLERGENEN, type Profiel, type VoorraadItem } from '../domain/types';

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

const PROFIEL = 'frigochef.profiel.v1';
const DIETEN = ['vegetarisch', 'veganistisch', 'pescotarisch', 'koolhydraatarm'];
const INTOLERANTIES = ['lactose', 'gluten'];
const lijstUit = (x: unknown, toegelaten: readonly string[]) => Array.isArray(x) && x.every(v => toegelaten.includes(v));

/** fout = er stond iets dat niet leesbaar is. Dan mag de app niet doen alsof er geen allergieën zijn. */
export function laadProfiel(store?: Store): { profiel: Profiel; fout: boolean } {
  const leeg: Profiel = { allergenen: [], dieet: [], intoleranties: [] };
  try {
    const tekst = (store ?? localStorage).getItem(PROFIEL);
    if (!tekst) return { profiel: leeg, fout: false };
    const p = JSON.parse(tekst);
    if (lijstUit(p.allergenen, ALLERGENEN) && lijstUit(p.dieet, DIETEN) && lijstUit(p.intoleranties, INTOLERANTIES)) return { profiel: p, fout: false };
  } catch { /* onleesbaar */ }
  return { profiel: leeg, fout: true };
}

export function bewaarProfiel(profiel: Profiel, store?: Store): boolean {
  try { (store ?? localStorage).setItem(PROFIEL, JSON.stringify(profiel)); return true; }
  catch { return false; }
}

function laadLijst<T>(sleutel: string, geldigItem: (x: any) => boolean, store?: Store): T[] {
  try {
    const s = store ?? localStorage;
    const tekst = s.getItem(sleutel);
    if (!tekst) return [];
    try {
      const data = JSON.parse(tekst);
      if (Array.isArray(data) && data.every(x => !!x && geldigItem(x))) return data;
    } catch { /* hieronder bewaren */ }
    s.setItem(sleutel + '.reservekopie', tekst);
    return [];
  } catch { return []; }
}
function bewaar(sleutel: string, data: unknown, store?: Store): boolean {
  try { (store ?? localStorage).setItem(sleutel, JSON.stringify(data)); return true; }
  catch { return false; }
}

export interface Bereid { recept: string; datum: string }
export const laadBoodschappen = (store?: Store) => laadLijst<Boodschap>('frigochef.boodschappen.v1', x => typeof x.naam === 'string' && typeof x.bronnen === 'object' && !!x.bronnen, store);
export const bewaarBoodschappen = (l: Boodschap[], store?: Store) => bewaar('frigochef.boodschappen.v1', l, store);
export const laadBereid = (store?: Store) => laadLijst<Bereid>('frigochef.bereid.v1', x => typeof x.recept === 'string' && typeof x.datum === 'string', store);
export const bewaarBereid = (l: Bereid[], store?: Store) => bewaar('frigochef.bereid.v1', l, store);
