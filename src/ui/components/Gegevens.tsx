import { useState, type ChangeEvent } from 'react';
import { maakReservekopie, zetTerug } from '../../storage/reservekopie';

export default function Gegevens() {
  const [fout, setFout] = useState('');
  const download = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([maakReservekopie()], { type: 'application/json' }));
    link.download = 'frigochef-reservekopie.json';
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const laad = async (e: ChangeEvent<HTMLInputElement>) => {
    const bestand = e.target.files?.[0];
    e.target.value = '';
    if (!bestand || !confirm('Dit vervangt alles in de app, ook je allergie-instellingen. Doorgaan?')) return;
    if (zetTerug(await bestand.text())) location.reload();
    else setFout('Dit bestand kon niet worden teruggezet. Er is niets veranderd.');
  };
  return (
    <section className="kaart space-y-3">
      <h2 className="text-lg font-black">Reservekopie</h2>
      <p className="text-sm text-black/60">Bewaar je gegevens in een bestand, of zet ze over naar een ander toestel. Het bestand bevat ook je allergieën.</p>
      <button className="knop knop-rustig w-full" onClick={download}>Gegevens bewaren in een bestand</button>
      <label className="knop knop-rustig w-full">Bestand terugzetten<input type="file" accept=".json,application/json" className="sr-only" onChange={laad} /></label>
      {fout && <p role="alert" className="text-sm font-bold text-red-700">{fout}</p>}
    </section>
  );
}
