import { laadBereid, laadBoodschappen, laadFavorieten, laadProfiel, laadVoorraad } from './opslag';

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
const SLEUTELS = ['voorraad', 'favorieten', 'profiel', 'boodschappen', 'bereid'].map(n => `frigochef.${n}.v1`);

export function maakReservekopie(store: Store = localStorage): string {
  const gegevens = Object.fromEntries(SLEUTELS.map(k => [k, store.getItem(k)]).filter(([, v]) => v !== null));
  return JSON.stringify({ app: 'frigochef', gegevens });
}

/** Controleert alles eerst; bij één fout verandert er niets. */
export function zetTerug(tekst: string, store: Store = localStorage): boolean {
  try {
    const { app, gegevens } = JSON.parse(tekst);
    if (app !== 'frigochef' || !gegevens) return false;
    const proef: Store = { getItem: k => (typeof gegevens[k] === 'string' ? gegevens[k] : null), setItem: () => { throw new Error('ongeldig'); }, removeItem() {} };
    const lezers = [laadVoorraad, laadFavorieten, undefined, laadBoodschappen, laadBereid];
    for (const [i, k] of SLEUTELS.entries()) {
      if (gegevens[k] === undefined) continue;
      if (typeof gegevens[k] !== 'string' || !Array.isArray(JSON.parse(gegevens[k])) && i !== 2) return false;
      const gelezen = lezers[i]?.(proef);
      if (gelezen && gelezen.length !== JSON.parse(gegevens[k]).length) return false;
    }
    if (laadProfiel(proef).fout) return false;
    for (const k of SLEUTELS) typeof gegevens[k] === 'string' ? store.setItem(k, gegevens[k]) : store.removeItem(k);
    return true;
  } catch { return false; }
}
