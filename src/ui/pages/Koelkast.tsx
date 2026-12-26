import { useState, type FormEvent } from 'react';
import { LuMinus, LuPencil, LuPlus, LuTrash2 } from 'react-icons/lu';
import { SUGGESTIES } from '../../data/suggesties';
import { CATEGORIEEN, type Eenheid, type Locatie, type VoorraadItem } from '../../domain/types';
import { getal } from '../../logic/boodschappen';
import { opVervaldatum, versheid, vervalTekst } from '../../logic/datum';

const LOCATIES: [Locatie, string][] = [['koelkast', 'Koelkast'], ['diepvries', 'Diepvries'], ['voorraadkast', 'Voorraadkast']];
const EENHEDEN: Eenheid[] = ['stuk', 'g', 'kg', 'ml', 'l', 'el', 'tl'];
const STAP: Record<Eenheid, number> = { stuk: 1, g: 50, kg: 0.5, ml: 100, l: 0.5, el: 1, tl: 1 };
const leeg = (locatie: Locatie): VoorraadItem => ({ id: '', naam: '', categorie: 'Overige', hoeveelheid: 1, eenheid: 'stuk', locatie });

export default function Koelkast({ items, nu, onWijzig }: { items: VoorraadItem[]; nu: string; onWijzig: (i: VoorraadItem[]) => void }) {
  const [locatie, setLocatie] = useState<Locatie>('koelkast');
  const [zoek, setZoek] = useState('');
  const [categorie, setCategorie] = useState('');
  const [sorteer, setSorteer] = useState('verval');
  const [form, setForm] = useState<VoorraadItem | null>(null);

  const lijst = items
    .filter(i => i.locatie === locatie && i.naam.toLowerCase().includes(zoek.trim().toLowerCase()) && (!categorie || i.categorie === categorie))
    .sort(sorteer === 'verval' ? opVervaldatum : (a, b) => a.naam.localeCompare(b.naam, 'nl'));

  const zet = (deel: Partial<VoorraadItem>) => setForm(f => (f ? { ...f, ...deel } : f));
  const kiesNaam = (naam: string) => {
    const s = !form?.id && SUGGESTIES.find(x => x.naam === naam.trim().toLowerCase());
    zet(s ? { naam, categorie: s.categorie, eenheid: s.eenheid } : { naam });
  };
  const bewaar = (e: FormEvent) => {
    e.preventDefault();
    if (!form || !form.naam.trim() || !(form.hoeveelheid > 0)) return;
    const item = { ...form, naam: form.naam.trim(), id: form.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` };
    onWijzig(form.id ? items.map(i => (i.id === item.id ? item : i)) : [...items, item]);
    setLocatie(item.locatie); setForm(null); setZoek(''); setCategorie('');
  };
  const pasAan = (item: VoorraadItem, richting: number) => {
    const n = Math.round((item.hoeveelheid + richting * STAP[item.eenheid]) * 100) / 100;
    if (n > 0) onWijzig(items.map(i => (i.id === item.id ? { ...i, hoeveelheid: n } : i)));
  };
  const verwijder = (item: VoorraadItem) => { if (confirm(`${item.naam} verwijderen?`)) onWijzig(items.filter(i => i.id !== item.id)); };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-black">Mijn koelkast</h1>
        {!form && <button className="knop knop-primair" onClick={() => setForm(leeg(locatie))}><LuPlus aria-hidden />Toevoegen</button>}
      </div>

      {form && (
        <form onSubmit={bewaar} className="kaart grid gap-3 sm:grid-cols-2">
          <h2 className="text-lg font-black sm:col-span-2">{form.id ? 'Ingrediënt wijzigen' : 'Nieuw ingrediënt'}</h2>
          <label className="sm:col-span-2">Naam
            <input className="veld" list="suggesties" autoFocus required value={form.naam} onChange={e => kiesNaam(e.target.value)} placeholder="bv. tomaat" />
            <datalist id="suggesties">{SUGGESTIES.map(s => <option key={s.naam} value={s.naam} />)}</datalist>
          </label>
          <label>Hoeveelheid<input className="veld" type="number" min="0.01" step="any" required value={Number.isNaN(form.hoeveelheid) ? '' : form.hoeveelheid} onChange={e => zet({ hoeveelheid: e.target.valueAsNumber })} /></label>
          <label>Eenheid<select className="veld" value={form.eenheid} onChange={e => zet({ eenheid: e.target.value as Eenheid })}>{EENHEDEN.map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Categorie<select className="veld" value={form.categorie} onChange={e => zet({ categorie: e.target.value as VoorraadItem['categorie'] })}>{CATEGORIEEN.map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Bewaarplaats<select className="veld" value={form.locatie} onChange={e => zet({ locatie: e.target.value as Locatie })}>{LOCATIES.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
          <label>Aankoopdatum (optioneel)<input className="veld" type="date" value={form.aankoopdatum ?? ''} onChange={e => zet({ aankoopdatum: e.target.value || undefined })} /></label>
          <label>Vervaldatum (optioneel)<input className="veld" type="date" value={form.vervaldatum ?? ''} onChange={e => zet({ vervaldatum: e.target.value || undefined })} /></label>
          <div className="flex gap-3 sm:col-span-2">
            <button type="submit" className="knop knop-primair flex-1">Bewaren</button>
            <button type="button" className="knop knop-rustig" onClick={() => setForm(null)}>Annuleren</button>
          </div>
        </form>
      )}

      <div className="flex rounded-2xl bg-white p-1 shadow-sm">
        {LOCATIES.map(([v, n]) => <button key={v} aria-pressed={locatie === v} onClick={() => setLocatie(v)} className={`min-h-11 flex-1 cursor-pointer rounded-xl text-sm font-bold ${locatie === v ? 'bg-donker text-white' : 'text-black/55'}`}>{n}</button>)}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <input className="veld col-span-2" type="search" aria-label="Zoeken" placeholder="Zoeken…" value={zoek} onChange={e => setZoek(e.target.value)} />
        <select className="veld" aria-label="Categorie filteren" value={categorie} onChange={e => setCategorie(e.target.value)}><option value="">Alle categorieën</option>{CATEGORIEEN.map(x => <option key={x}>{x}</option>)}</select>
        <select className="veld" aria-label="Sorteren" value={sorteer} onChange={e => setSorteer(e.target.value)}><option value="verval">Op vervaldatum</option><option value="naam">Op naam</option></select>
      </div>

      {lijst.length === 0 ? <p className="kaart text-center text-black/60">Hier staat niets{zoek || categorie ? ' dat past bij je zoekopdracht' : ' nog'}.</p> : (
        <ul className="space-y-2">{lijst.map(i => {
          const v = versheid(i, nu);
          return (
            <li key={i.id} className={`kaart flex flex-wrap items-center gap-3 !p-4 ${v === 'vervallen' ? '!ring-2 !ring-red-500' : v === 'binnenkort' ? '!ring-2 !ring-oranje' : ''}`}>
              <div className="min-w-40 flex-1">
                <p className="font-black">{i.naam}</p>
                <p className="text-sm text-black/55">{i.categorie} · <span className={v === 'vervallen' ? 'font-bold text-red-700' : v === 'binnenkort' ? 'font-bold text-amber-700' : ''}>{vervalTekst(i, nu)}</span></p>
              </div>
              <div className="flex items-center gap-1">
                <button className="knop knop-rustig !min-h-11 !px-3" aria-label={`Minder ${i.naam}`} onClick={() => pasAan(i, -1)}><LuMinus /></button>
                <span className="min-w-16 text-center font-bold">{getal(i.hoeveelheid)} {i.eenheid}</span>
                <button className="knop knop-rustig !min-h-11 !px-3" aria-label={`Meer ${i.naam}`} onClick={() => pasAan(i, 1)}><LuPlus /></button>
              </div>
              <div className="ml-auto flex gap-1">
                <button className="knop !min-h-11 !px-3 text-donker" aria-label={`Wijzig ${i.naam}`} onClick={() => { setForm(i); scrollTo(0, 0); }}><LuPencil /></button>
                <button className="knop !min-h-11 !px-3 text-red-700" aria-label={`Verwijder ${i.naam}`} onClick={() => verwijder(i)}><LuTrash2 /></button>
              </div>
            </li>);
        })}</ul>
      )}
    </div>
  );
}
