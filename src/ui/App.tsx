import { useEffect, useState } from 'react';
import { LuHeart, LuHouse, LuRefrigerator, LuShieldCheck, LuShoppingBasket, LuUtensils } from 'react-icons/lu';
import type { VoorraadItem } from '../domain/types';
import { vandaag } from '../logic/datum';
import { zoekIngredient } from '../domain/ingredienten';
import { voegToe } from '../logic/boodschappen';
import { bewaarBereid, bewaarBoodschappen, bewaarFavorieten, bewaarProfiel, bewaarVoorraad, laadBereid, laadBoodschappen, laadFavorieten, laadProfiel, laadVoorraad } from '../storage/opslag';
import Home from './pages/Home';
import Koelkast from './pages/Koelkast';
import Recepten from './pages/Recepten';
import Profiel from './pages/Profiel';
import Boodschappen from './pages/Boodschappen';
import ReceptDetail from './pages/ReceptDetail';

export const LOGO = '/images/logo.png';
const PAGINAS = [
  { pad: 'home', label: 'Home', kort: 'Home', Icoon: LuHouse },
  { pad: 'koelkast', label: 'Mijn koelkast', kort: 'Koelkast', Icoon: LuRefrigerator },
  { pad: 'recepten', label: 'Recepten', kort: 'Recepten', Icoon: LuUtensils },
  { pad: 'boodschappen', label: 'Boodschappenlijst', kort: 'Lijstje', Icoon: LuShoppingBasket },
  { pad: 'favorieten', label: 'Favorieten', kort: 'Favorieten', Icoon: LuHeart },
];
const huidigPad = () => (location.hash.startsWith('#/recept/') ? location.hash.slice(2) : location.hash === '#/profiel' ? 'profiel' : PAGINAS.find(p => `#/${p.pad}` === location.hash)?.pad ?? 'home');

export default function App() {
  const [pad, setPad] = useState(huidigPad);
  const [items, setItems] = useState<VoorraadItem[]>(() => laadVoorraad());
  const [opslagFout, setOpslagFout] = useState(false);
  const [favorieten, setFavorieten] = useState<string[]>(() => laadFavorieten());
  const [opgeslagen, setOpgeslagen] = useState(() => laadProfiel());
  const profiel = opgeslagen.profiel;
  const [boodschappen, setBoodschappen] = useState(() => laadBoodschappen());
  const [bereid, setBereid] = useState(() => laadBereid());
  const nu = vandaag();

  useEffect(() => {
    const wissel = () => { setPad(huidigPad()); scrollTo(0, 0); };
    addEventListener('hashchange', wissel);
    return () => removeEventListener('hashchange', wissel);
  }, []);

  const wijzig = (nieuw: VoorraadItem[]) => { setItems(nieuw); setOpslagFout(!bewaarVoorraad(nieuw)); };

  const wisselFavoriet = (id: string) => {
    const nieuw = favorieten.includes(id) ? favorieten.filter(x => x !== id) : [...favorieten, id];
    setFavorieten(nieuw); setOpslagFout(!bewaarFavorieten(nieuw));
  };

  const wijzigProfiel = (p: typeof profiel) => { setOpgeslagen({ profiel: p, fout: false }); setOpslagFout(!bewaarProfiel(p)); };
  // Onleesbare instellingen: geen recepten tonen tot ze opnieuw zijn ingesteld.
  const geblokkeerd = opgeslagen.fout && pad !== 'profiel' && pad !== 'koelkast';

  const wijzigBoodschappen = (l: typeof boodschappen) => { setBoodschappen(l); setOpslagFout(!bewaarBoodschappen(l)); };
  const markeerBereid = (recept: string) => { const l = [...bereid, { recept, datum: nu }]; setBereid(l); setOpslagFout(!bewaarBereid(l)); };

  const nav = (mobiel: boolean) => PAGINAS.map(({ pad: p, label, kort, Icoon }) => (
    <a key={p} href={`#/${p}`} aria-current={pad === p ? 'page' : undefined}
      className={`${mobiel ? 'flex flex-1 flex-col items-center gap-1 py-2 text-[11px]' : 'flex items-center gap-3 rounded-2xl px-4 py-3'} font-bold ${pad === p ? (mobiel ? 'text-donker' : 'bg-licht text-donker') : 'text-black/55'}`}>
      <Icoon className={mobiel ? 'size-6' : 'size-5'} aria-hidden />{mobiel ? kort : label}
    </a>
  ));

  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col gap-1 bg-white p-4 shadow-sm lg:flex">
        <a href="#/home" className="mb-6 flex items-center gap-3 px-2">
          <img src={LOGO} alt="" className="size-14" />
          <span className="text-xl font-black text-donker">FrigoChef</span>
        </a>
        <nav aria-label="Hoofdmenu" className="flex flex-col gap-1">{nav(false)}</nav>
        <a href="#/profiel" aria-current={pad === 'profiel' ? 'page' : undefined} className={`mt-auto flex items-center gap-3 rounded-2xl px-4 py-3 font-bold ${pad === 'profiel' ? 'bg-licht text-donker' : 'text-black/55'}`}><LuShieldCheck className="size-5" aria-hidden />Allergieën</a>
      </aside>

      <header className="flex items-center gap-2 px-4 pt-4 lg:hidden">
        <img src={LOGO} alt="" className="size-11" />
        <span className="text-lg font-black text-donker">FrigoChef</span>
        <a href="#/profiel" className="ml-auto flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-donker shadow-sm"><LuShieldCheck className="size-5" aria-hidden />Allergieën</a>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-5 pb-28 lg:px-8 lg:pt-10">
        {opslagFout && <p role="alert" className="mb-4 rounded-2xl bg-red-100 p-4 text-red-900">Bewaren lukt niet in deze browser. Je wijzigingen gaan verloren bij het sluiten.</p>}
        {geblokkeerd ? <div role="alert" className="kaart space-y-3"><p>Je allergie-instellingen konden niet worden gelezen. Stel ze opnieuw in voor je recepten bekijkt.</p><a href="#/profiel" className="knop knop-primair">Opnieuw instellen</a></div> : <>
        {pad === 'home' && <Home items={items} nu={nu} profiel={profiel} />}
        {pad === 'koelkast' && <Koelkast items={items} nu={nu} onWijzig={wijzig} />}
        {pad === 'recepten' && <Recepten profiel={profiel} key="recepten" items={items} nu={nu} favorieten={favorieten} onFavoriet={wisselFavoriet} />}
        {pad === 'boodschappen' && <Boodschappen lijst={boodschappen} onWijzig={wijzigBoodschappen} />}
        {pad.startsWith('recept/') && <ReceptDetail key={pad} id={pad.slice(7)} items={items} nu={nu} profiel={profiel} favorieten={favorieten} bereid={bereid}
          onFavoriet={wisselFavoriet} onBereid={markeerBereid}
          onBoodschappen={(ontbrekend, recept) => wijzigBoodschappen(ontbrekend.reduce((l, o) => voegToe(l, zoekIngredient(o.id)?.naam ?? o.id, o.hoeveelheid, o.eenheid, recept), boodschappen))} />}
        {pad === 'favorieten' && <Recepten profiel={profiel} key="favorieten" items={items} nu={nu} favorieten={favorieten} onFavoriet={wisselFavoriet} alleenFavorieten />}
        {pad === 'profiel' && <Profiel profiel={profiel} onWijzig={wijzigProfiel} />}
        </>}
      </main>

      <nav aria-label="Hoofdmenu" className="fixed inset-x-0 bottom-0 flex bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(0,0,0,0.08)] lg:hidden">{nav(true)}</nav>
    </div>
  );
}
