import { useState, type FormEvent } from 'react';
import { LuPlus, LuTrash2 } from 'react-icons/lu';
import { SUGGESTIES } from '../../data/suggesties';
import { CATEGORIEEN, type Eenheid } from '../../domain/types';
import { getal, totaal, voegToe, type Boodschap } from '../../logic/boodschappen';

const EENHEDEN: Eenheid[] = ['stuk', 'g', 'kg', 'ml', 'l', 'el', 'tl'];

export default function Boodschappen({ lijst, onWijzig }: { lijst: Boodschap[]; onWijzig: (l: Boodschap[]) => void }) {
  const [naam, setNaam] = useState('');
  const [aantal, setAantal] = useState('1');
  const [eenheid, setEenheid] = useState<Eenheid>('stuk');
  const voeg = (e: FormEvent) => {
    e.preventDefault();
    const n = Number(aantal.replace(',', '.'));
    if (!naam.trim() || !(n > 0)) return;
    onWijzig(voegToe(lijst, naam, n, eenheid)); setNaam(''); setAantal('1');
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">Boodschappenlijst</h1>
      <form onSubmit={voeg} className="kaart grid grid-cols-2 gap-2">
        <input className="veld col-span-2" list="producten" aria-label="Product" placeholder="Wat heb je nodig?" required value={naam}
          onChange={e => { setNaam(e.target.value); const s = SUGGESTIES.find(x => x.naam === e.target.value.trim().toLowerCase()); if (s) setEenheid(s.eenheid); }} />
        <datalist id="producten">{SUGGESTIES.map(s => <option key={s.naam} value={s.naam} />)}</datalist>
        <input className="veld" inputMode="decimal" aria-label="Aantal" value={aantal} onChange={e => setAantal(e.target.value)} />
        <select className="veld" aria-label="Eenheid" value={eenheid} onChange={e => setEenheid(e.target.value as Eenheid)}>{EENHEDEN.map(x => <option key={x}>{x}</option>)}</select>
        <button type="submit" className="knop knop-primair col-span-2"><LuPlus aria-hidden />Op de lijst</button>
      </form>
      {lijst.length === 0 && <p className="kaart text-black/60">Je lijst is leeg.</p>}
      {CATEGORIEEN.map(c => {
        const groep = lijst.filter(b => b.categorie === c).sort((a, b) => Number(a.klaar) - Number(b.klaar) || a.naam.localeCompare(b.naam, 'nl'));
        return groep.length > 0 && (
          <section key={c} className="kaart">
            <h2 className="font-black text-donker">{c}</h2>
            <ul className="divide-y divide-black/5">{groep.map(b => (
              <li key={b.id} className="flex items-center gap-2">
                <label className="flex min-h-12 flex-1 cursor-pointer items-center gap-3">
                  <input type="checkbox" className="size-5 accent-donker" checked={b.klaar} onChange={() => onWijzig(lijst.map(x => (x.id === b.id ? { ...x, klaar: !x.klaar } : x)))} />
                  <span className={b.klaar ? 'text-black/40 line-through' : ''}>{getal(totaal(b))} {b.eenheid} {b.naam}</span>
                </label>
                <button className="grid size-11 cursor-pointer place-items-center text-red-700" aria-label={`Verwijder ${b.naam}`} onClick={() => onWijzig(lijst.filter(x => x.id !== b.id))}><LuTrash2 /></button>
              </li>))}</ul>
          </section>);
      })}
      {lijst.some(b => b.klaar) && <button className="knop knop-rustig w-full" onClick={() => onWijzig(lijst.filter(b => !b.klaar))}>Afgevinkte verwijderen</button>}
    </div>
  );
}
