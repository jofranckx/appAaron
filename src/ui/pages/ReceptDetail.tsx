import { useState } from 'react';
import { LuClock, LuHeart, LuMinus, LuPlus, LuShoppingBasket } from 'react-icons/lu';
import { RECEPTEN } from '../../data/recepten';
import { controleer, DISCLAIMER, teVermijden } from '../../domain/allergenen';
import { zoekIngredient } from '../../domain/ingredienten';
import { watKanIkKoken } from '../../domain/matching';
import type { Profiel, ReceptIngredient, VoorraadItem } from '../../domain/types';
import { getal } from '../../logic/boodschappen';
import type { Bereid } from '../../storage/opslag';

interface Props {
  id: string; items: VoorraadItem[]; nu: string; profiel: Profiel; favorieten: string[]; bereid: Bereid[];
  onFavoriet: (id: string) => void; onBereid: (id: string) => void; onBoodschappen: (ontbrekend: ReceptIngredient[], recept: string) => void;
}
const naam = (id: string) => zoekIngredient(id)?.naam ?? id;

export default function ReceptDetail({ id, items, nu, profiel, favorieten, bereid, onFavoriet, onBereid, onBoodschappen }: Props) {
  const recept = RECEPTEN.find(r => r.id === id);
  const [personen, setPersonen] = useState(recept?.personen ?? 2);
  const [toegevoegd, setToegevoegd] = useState(0);
  const terug = <a href="#/recepten" className="font-bold text-donker underline">Terug naar recepten</a>;
  if (!recept) return <p className="kaart">Dit recept bestaat niet. {terug}</p>;
  // Zelfde centrale controle als in de overzichten: een verboden recept wordt ook via een directe link niet getoond.
  const r = watKanIkKoken([recept], items, profiel, nu, personen).alle[0];
  if (!r) {
    const c = controleer(recept, profiel);
    return (<div role="alert" className="space-y-3 rounded-3xl bg-red-100 p-5 text-red-950">
      <h1 className="text-xl font-black">{c.status === 'rood' ? 'Rood: niet geschikt voor jou' : 'Past niet bij je voorkeuren'}</h1>
      {c.status === 'rood' && <ul className="list-disc pl-5">{c.redenen.map(x => <li key={x}>{x}</li>)}</ul>}
      {terug}</div>);
  }
  const keren = bereid.filter(b => b.recept === id);
  const favoriet = favorieten.includes(id);
  return (
    <div className="space-y-4">
      {terug}
      <div className="flex items-start justify-between gap-3">
        <h1 className="text-2xl font-black">{recept.naam}</h1>
        <button onClick={() => onFavoriet(id)} aria-pressed={favoriet} aria-label="Favoriet" className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-oranje shadow-sm"><LuHeart className={`size-6 ${favoriet ? 'fill-current' : ''}`} aria-hidden /></button>
      </div>
      <p className="text-black/60">{recept.beschrijving}</p>
      <p className="flex items-center gap-2 text-sm"><LuClock aria-hidden />{recept.minuten} min · {recept.moeilijkheid}</p>

      {teVermijden(profiel).length > 0 && (r.controle.status === 'groen'
        ? <p className="rounded-2xl bg-licht p-4 text-sm text-donker"><strong>Groen:</strong> geen van je allergenen gevonden in de bekende gegevens. {DISCLAIMER}</p>
        : <div className="rounded-2xl bg-orange-100 p-4 text-sm text-orange-950"><strong>Oranje: extra controle nodig</strong>
            <ul className="list-disc pl-5">{[...new Set(r.controle.redenen)].map(x => <li key={x}>{x}</li>)}</ul><p>{DISCLAIMER}</p></div>)}

      <section className="kaart">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black">Ingrediënten</h2>
          <div className="flex items-center gap-2">
            <button className="knop knop-rustig !px-3" aria-label="Minder personen" disabled={personen <= 1} onClick={() => { setPersonen(personen - 1); setToegevoegd(0); }}><LuMinus /></button>
            <span className="min-w-24 text-center font-bold">{personen} {personen === 1 ? 'persoon' : 'personen'}</span>
            <button className="knop knop-rustig !px-3" aria-label="Meer personen" disabled={personen >= 12} onClick={() => { setPersonen(personen + 1); setToegevoegd(0); }}><LuPlus /></button>
          </div>
        </div>
        <ul className="mt-3 divide-y divide-black/5">{recept.ingredienten.map(i => {
          const mist = r.ontbrekend.some(o => o.id === i.id);
          return (<li key={i.id} className="flex justify-between gap-3 py-2">
            <span>{getal((i.hoeveelheid * personen) / recept.personen)} {i.eenheid} {naam(i.id)}{i.vervangers && <span className="text-sm text-black/55"> (of {i.vervangers.map(naam).join(', ')})</span>}</span>
            <span className={`shrink-0 text-sm font-bold ${mist ? 'text-amber-700' : 'text-donker'}`}>{mist ? 'ontbreekt' : r.nakijken.includes(i.id) ? 'kijk na' : 'in huis'}</span>
          </li>);
        })}</ul>
        {r.ontbrekend.length > 0 && <button className="knop knop-primair mt-3 w-full" onClick={() => { onBoodschappen(r.ontbrekend, id); setToegevoegd(r.ontbrekend.length); }}><LuShoppingBasket aria-hidden />Zet ontbrekende op boodschappenlijst</button>}
        <p role="status" className="mt-2 text-sm text-donker">{toegevoegd > 0 && <>{toegevoegd} ingrediënt(en) op je <a className="font-bold underline" href="#/boodschappen">boodschappenlijst</a>.</>}</p>
      </section>

      <section className="kaart">
        <h2 className="text-lg font-black">Zo maak je het</h2>
        {personen !== recept.personen && <p className="mt-1 text-sm text-amber-700">Hoeveelheden en tijden in de stappen gelden voor {recept.personen} personen.</p>}
        <ol className="mt-3 space-y-3">{recept.stappen.map((s, n) => (
          <li key={s} className="flex gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-licht font-black text-donker">{n + 1}</span><p>{s}</p></li>))}</ol>
      </section>

      <button className="knop w-full bg-oranje text-black" disabled={keren.some(b => b.datum === nu)} onClick={() => onBereid(id)}>{keren.some(b => b.datum === nu) ? 'Vandaag bereid ✓' : 'Ik heb dit gemaakt'}</button>
      {keren.length > 0 && <p className="text-center text-sm text-black/60">Al {keren.length} keer gemaakt. Pas je voorraad zelf aan bij <a className="underline" href="#/koelkast">Mijn koelkast</a>.</p>}
    </div>
  );
}
