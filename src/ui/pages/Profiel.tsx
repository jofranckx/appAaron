import Gegevens from '../components/Gegevens';
import { ALLERGEEN_NAMEN } from '../../domain/allergenen';
import { ALLERGENEN, type Dieet, type Intolerantie, type Profiel as ProfielType } from '../../domain/types';

const INTOLERANTIES: [Intolerantie, string][] = [['lactose', 'Lactose-intolerantie'], ['gluten', 'Glutenvrij']];
const DIETEN: [Dieet, string][] = [['vegetarisch', 'Vegetarisch'], ['veganistisch', 'Veganistisch'], ['pescotarisch', 'Pescotarisch'], ['koolhydraatarm', 'Koolhydraatarm']];

function Groep<T extends string>({ titel, uitleg, opties, gekozen, onKies }: { titel: string; uitleg: string; opties: [T, string][]; gekozen: T[]; onKies: (n: T[]) => void }) {
  return (
    <fieldset className="kaart">
      <legend className="float-left w-full text-lg font-black">{titel}</legend>
      <p className="clear-both text-sm text-black/60">{uitleg}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">{opties.map(([w, label]) => (
        <label key={w} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl bg-creme px-4 font-bold">
          <input type="checkbox" className="size-5 accent-donker" checked={gekozen.includes(w)} onChange={() => onKies(gekozen.includes(w) ? gekozen.filter(x => x !== w) : [...gekozen, w])} />{label}
        </label>))}
      </div>
    </fieldset>
  );
}

export default function Profiel({ profiel, onWijzig }: { profiel: ProfielType; onWijzig: (p: ProfielType) => void }) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">Allergieën en voorkeuren</h1>
      <p role="note" className="rounded-2xl bg-amber-100 p-4 text-sm text-amber-950">FrigoChef helpt, maar geeft <strong>geen garantie</strong>. Controleer altijd de verpakking, ook op sporen en kruisbesmetting. Vraag bij twijfel raad aan je arts of diëtist.</p>
      <Groep titel="Allergieën" uitleg="Recepten die dit bevatten, worden verborgen." opties={ALLERGENEN.map(a => [a, ALLERGEEN_NAMEN[a]])} gekozen={profiel.allergenen} onKies={allergenen => onWijzig({ ...profiel, allergenen })} />
      <Groep titel="Intoleranties" uitleg="Bij lactose verbergen we voorzichtigheidshalve alles met melk." opties={INTOLERANTIES} gekozen={profiel.intoleranties ?? []} onKies={intoleranties => onWijzig({ ...profiel, intoleranties })} />
      <Groep titel="Voedingsvoorkeuren" uitleg="Koolhydraatarm is een ruwe keuze: geen brood, pasta, rijst, aardappel of banaan." opties={DIETEN} gekozen={profiel.dieet} onKies={dieet => onWijzig({ ...profiel, dieet })} />
      <p className="text-sm text-black/60">Je keuzes worden meteen bewaard, alleen op dit toestel.</p>
      <a href="#/recepten" className="knop knop-primair">Naar de recepten</a>
      <Gegevens />
    </div>
  );
}
