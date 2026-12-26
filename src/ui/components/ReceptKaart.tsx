import { LuClock, LuHeart, LuUsers } from 'react-icons/lu';
import { zoekIngredient } from '../../domain/ingredienten';
import type { Resultaat } from '../../domain/matching';

const naam = (id: string) => zoekIngredient(id)?.naam ?? id;

export default function ReceptKaart({ r, favoriet, onFavoriet, toonControle }: { r: Resultaat; toonControle?: boolean; favoriet?: boolean; onFavoriet?: (id: string) => void }) {
  return (
    <article className="kaart">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-black"><a href={`#/recept/${r.recept.id}`} className="underline decoration-fris/50 underline-offset-4">{r.recept.naam}</a></h3>
        <span className="flex shrink-0 items-center gap-1">
          <span className="rounded-full bg-licht px-2 py-1 text-sm font-black text-donker">{r.score}%</span>
          {onFavoriet && <button onClick={() => onFavoriet(r.recept.id)} aria-pressed={favoriet} aria-label={`Favoriet: ${r.recept.naam}`} className="grid size-11 cursor-pointer place-items-center rounded-full text-oranje"><LuHeart className={`size-6 ${favoriet ? 'fill-current' : ''}`} aria-hidden /></button>}
        </span>
      </div>
      <p className="mt-1 text-sm text-black/60">{r.recept.beschrijving}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="flex items-center gap-1"><LuClock aria-hidden />{r.recept.minuten} min</span>
        <span className="flex items-center gap-1"><LuUsers aria-hidden />{r.recept.personen} pers.</span>
        <span>{r.recept.moeilijkheid}</span>
      </p>
      <p className="mt-2 text-sm">{r.recept.ingredienten.length - r.ontbrekend.length} van {r.recept.ingredienten.length} ingrediënten in huis</p>
      {r.ontbrekend.length > 0 && <p className="text-sm font-bold text-amber-700">Ontbreekt: {r.ontbrekend.map(o => naam(o.id)).join(', ')}</p>}
      {r.nakijken.length > 0 && <p className="text-sm text-amber-700">Kijk na of je genoeg hebt: {r.nakijken.map(naam).join(', ')}</p>}
      <a href={`#/recept/${r.recept.id}`} className="knop knop-rustig mt-3 w-full">Bekijk recept</a>
      {toonControle && (r.controle.status === 'groen'
        ? <p className="mt-3 rounded-2xl bg-licht p-3 text-sm text-donker"><strong>Groen:</strong> geen van je allergenen gevonden in de bekende gegevens. Geen garantie.</p>
        : <div className="mt-3 rounded-2xl bg-orange-100 p-3 text-sm text-orange-950"><strong>Oranje: extra controle nodig</strong>
            <ul className="list-disc pl-5">{[...new Set(r.controle.redenen)].map(x => <li key={x}>{x}</li>)}</ul></div>)}
    </article>
  );
}
