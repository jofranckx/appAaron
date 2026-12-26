import { RECEPTEN } from '../../data/recepten';
import { watKanIkKoken } from '../../domain/matching';
import type { VoorraadItem } from '../../domain/types';
import ReceptKaart from '../components/ReceptKaart';

export default function Recepten({ items, nu }: { items: VoorraadItem[]; nu: string }) {
  const r = watKanIkKoken(RECEPTEN, items, { allergenen: [], dieet: [] }, nu);
  const getoond = new Set([...r.allesInHuis, ...r.bijna].map(x => x.recept.id));
  const groepen = [['Alles in huis', r.allesInHuis], ['Bijna alles in huis', r.bijna], ['Restjes redden', r.restjes.filter(x => !getoond.has(x.recept.id))]] as const;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">Wat kan ik koken?</h1>
      <p role="note" className="rounded-2xl bg-amber-100 p-4 text-sm text-amber-950">Allergieën instellen kan nog niet. Deze recepten zijn <strong>niet</strong> op allergenen gefilterd voor jou. Controleer altijd de verpakkingen.</p>
      {groepen.every(([, lijst]) => lijst.length === 0) && <p className="kaart">Nog geen voorstellen. Voeg eerst ingrediënten toe bij <a href="#/koelkast" className="font-bold text-donker underline">Mijn koelkast</a>. Er zitten nu nog maar 4 voorbeeldrecepten in.</p>}
      {groepen.map(([titel, lijst]) => lijst.length > 0 && (
        <section key={titel}><h2 className="mb-3 text-lg font-black">{titel}</h2>
          <div className="grid gap-3 sm:grid-cols-2">{lijst.map(x => <ReceptKaart key={x.recept.id} r={x} />)}</div></section>
      ))}
    </div>
  );
}
