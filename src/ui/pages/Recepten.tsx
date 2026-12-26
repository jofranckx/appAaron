import { useState } from 'react';
import { RECEPTEN } from '../../data/recepten';
import { teVermijden } from '../../domain/allergenen';
import { watKanIkKoken, type Resultaat } from '../../domain/matching';
import type { Profiel, VoorraadItem } from '../../domain/types';
import { FILTERS, pastBijFilters, type Filter } from '../../logic/filters';
import ReceptKaart from '../components/ReceptKaart';

interface Props { items: VoorraadItem[]; nu: string; favorieten: string[]; onFavoriet: (id: string) => void; alleenFavorieten?: boolean; profiel: Profiel }

export default function Recepten({ items, nu, favorieten, onFavoriet, alleenFavorieten, profiel }: Props) {
  const [actief, setActief] = useState<Filter[]>([]);
  const r = watKanIkKoken(RECEPTEN, items, profiel, nu);
  const controleren = teVermijden(profiel).length > 0;
  const verborgen = RECEPTEN.length - r.alle.length;
  const filters: Filter[] = alleenFavorieten ? ['favoriet'] : actief;
  const zeef = (lijst: Resultaat[]) => lijst.filter(x => pastBijFilters(x, filters, favorieten));

  let groepen: [string, Resultaat[]][];
  if (filters.includes('favoriet')) groepen = [['Jouw favorieten', zeef(r.alle)]];
  else if (filters.includes('restjes')) groepen = [['Restjes redden', zeef(r.restjes)]];
  else {
    const gekookt = new Set([...r.allesInHuis, ...r.bijna].map(x => x.recept.id));
    const restjes = r.restjes.filter(x => !gekookt.has(x.recept.id));
    const gebruikt = new Set([...gekookt, ...restjes.map(x => x.recept.id)]);
    groepen = [['Alles in huis', zeef(r.allesInHuis)], ['Bijna alles in huis', zeef(r.bijna)], ['Restjes redden', zeef(restjes)],
      ['Meer inspiratie', zeef(r.alle.filter(x => !gebruikt.has(x.recept.id)))]];
  }
  const wissel = (f: Filter) => setActief(a => (a.includes(f) ? a.filter(x => x !== f) : [...a, f]));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">{alleenFavorieten ? 'Favorieten' : 'Wat kan ik koken?'}</h1>
      <p role="note" className="rounded-2xl bg-amber-100 p-4 text-sm text-amber-950">
        {controleren || profiel.dieet.length ? `Gefilterd op jouw keuzes: ${verborgen} recept(en) verborgen. ` : 'Je hebt geen allergieën of voorkeuren ingesteld. '}
        Controleer altijd de verpakkingen. <a href="#/profiel" className="font-bold underline">Aanpassen</a></p>
      {!alleenFavorieten && <div className="flex flex-wrap gap-2" aria-label="Filters">
        {FILTERS.map(([f, label]) => <button key={f} aria-pressed={actief.includes(f)} onClick={() => wissel(f)}
          className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-bold ${actief.includes(f) ? 'bg-donker text-white' : 'bg-white text-donker shadow-sm'}`}>{label}</button>)}
      </div>}
      {groepen.every(([, lijst]) => lijst.length === 0) && <p className="kaart">{alleenFavorieten ? 'Geen favorieten om te tonen. Tik bij een recept op het hartje. Favorieten die niet bij je allergieën of voorkeuren passen, blijven verborgen.' : 'Geen recepten gevonden. Zet een filter uit of voeg ingrediënten toe.'}</p>}
      {groepen.map(([titel, lijst]) => lijst.length > 0 && (
        <section key={titel}><h2 className="mb-3 text-lg font-black">{titel}</h2>
          <div className="grid gap-3 sm:grid-cols-2">{lijst.map(x => <ReceptKaart key={x.recept.id} r={x} favoriet={favorieten.includes(x.recept.id)} onFavoriet={onFavoriet} toonControle={controleren} />)}</div></section>
      ))}
    </div>
  );
}
