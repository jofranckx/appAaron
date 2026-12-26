import { LuRefrigerator, LuTriangleAlert, LuUtensils } from 'react-icons/lu';
import { RECEPTEN } from '../../data/recepten';
import { teVermijden } from '../../domain/allergenen';
import { watKanIkKoken } from '../../domain/matching';
import type { Profiel, VoorraadItem } from '../../domain/types';
import { opVervaldatum, versheid, vervalTekst } from '../../logic/datum';
import ReceptKaart from '../components/ReceptKaart';
import { LOGO } from '../App';

export default function Home({ items, nu, profiel }: { items: VoorraadItem[]; nu: string; profiel: Profiel }) {
  const dringend = items.filter(i => ['binnenkort', 'vervallen'].includes(versheid(i, nu))).sort(opVervaldatum);
  const tips = watKanIkKoken(RECEPTEN, items, profiel, nu).restjes.slice(0, 2);
  const tel = (l: VoorraadItem['locatie']) => items.filter(i => i.locatie === l).length;
  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] bg-donker p-6 text-center text-white sm:p-10">
        <img src={LOGO} alt="FrigoChef logo" className="mx-auto size-32 sm:size-40" />
        <h1 className="mt-4 text-3xl font-black">Welkom in je keuken!</h1>
        <p className="mt-2 text-white/85">Kook lekker met wat je nog in huis hebt en gooi minder weg.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href="#/recepten" className="knop min-h-16 bg-oranje text-lg text-black hover:brightness-105"><LuUtensils aria-hidden />Wat kan ik koken?</a>
          <a href="#/koelkast" className="knop knop-rustig min-h-16"><LuRefrigerator aria-hidden />Mijn koelkast</a>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3" aria-label="Samenvatting voorraad">
        {([['koelkast', 'Koelkast'], ['diepvries', 'Diepvries'], ['voorraadkast', 'Voorraad']] as const).map(([l, naam]) => (
          <a key={l} href="#/koelkast" className="kaart text-center"><strong className="block text-3xl text-donker">{tel(l)}</strong><span className="text-sm text-black/60">{naam}</span></a>
        ))}
      </section>

      <section className="kaart">
        <h2 className="flex items-center gap-2 text-lg font-black"><LuTriangleAlert className="text-oranje" aria-hidden />Eerst opgebruiken</h2>
        {dringend.length === 0 ? <p className="mt-2 text-black/60">Niets vervalt de komende dagen.</p> : (
          <ul className="mt-2 divide-y divide-black/5">{dringend.map(i => (
            <li key={i.id} className="flex justify-between gap-3 py-2"><span>{i.naam}</span><span className={versheid(i, nu) === 'vervallen' ? 'font-bold text-red-700' : 'font-bold text-amber-700'}>{vervalTekst(i, nu)}</span></li>
          ))}</ul>
        )}
      </section>

      <section className="kaart">
        <h2 className="text-lg font-black">In huis</h2>
        {items.length === 0 ? <p className="mt-2 text-black/60">Nog niets toegevoegd. Begin bij <a className="font-bold text-donker underline" href="#/koelkast">Mijn koelkast</a>.</p>
          : <ul className="mt-3 flex flex-wrap gap-2">{items.map(i => <li key={i.id} className="max-w-full rounded-full bg-licht px-3 py-1 text-sm font-bold wrap-anywhere text-donker">{i.naam}</li>)}</ul>}
      </section>

      {tips.length > 0 && <section><h2 className="mb-3 text-lg font-black">Aanbevolen voor jou</h2>
        <div className="grid gap-3 sm:grid-cols-2">{tips.map(t => <ReceptKaart key={t.recept.id} r={t} toonControle={teVermijden(profiel).length > 0} />)}</div></section>}
    </div>
  );
}
