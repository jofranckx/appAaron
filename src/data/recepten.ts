import type { Recept } from '../domain/types';

export const RECEPTEN: Recept[] = [
  { id: 'omelet', naam: 'Boerenomelet met restgroenten', beschrijving: 'Snel en ideaal voor groenten die op moeten.', minuten: 15, moeilijkheid: 'makkelijk', personen: 2, budget: true,
    ingredienten: [{ id: 'ei', hoeveelheid: 4, eenheid: 'stuk' }, { id: 'ui', hoeveelheid: 1, eenheid: 'stuk' }, { id: 'tomaat', hoeveelheid: 2, eenheid: 'stuk' }, { id: 'olie', hoeveelheid: 1, eenheid: 'el' }],
    stappen: ['Snipper de ui en snijd de tomaten.', 'Bak de ui glazig in de olie en voeg de tomaat toe.', 'Klop de eieren, giet ze erbij en laat op zacht vuur volledig stollen.'] },
  { id: 'wentelteefjes', naam: 'Wentelteefjes (verloren brood)', beschrijving: 'De klassieker voor oud brood.', minuten: 20, moeilijkheid: 'makkelijk', personen: 2, budget: true,
    ingredienten: [{ id: 'brood', hoeveelheid: 4, eenheid: 'stuk' }, { id: 'ei', hoeveelheid: 2, eenheid: 'stuk' }, { id: 'melk', hoeveelheid: 200, eenheid: 'ml' }, { id: 'boter', hoeveelheid: 20, eenheid: 'g', vervangers: ['olie'] }],
    stappen: ['Klop de eieren los met de melk.', 'Week de sneetjes brood kort in het mengsel.', 'Bak ze goudbruin in de boter.'] },
  { id: 'soep', naam: 'Groentesoep van restjes', beschrijving: 'Warme soep van wat er nog ligt.', minuten: 35, moeilijkheid: 'makkelijk', personen: 4, budget: true,
    ingredienten: [{ id: 'wortel', hoeveelheid: 3, eenheid: 'stuk' }, { id: 'prei', hoeveelheid: 1, eenheid: 'stuk' }, { id: 'ui', hoeveelheid: 1, eenheid: 'stuk' }, { id: 'bouillon', hoeveelheid: 2, eenheid: 'stuk' }],
    stappen: ['Maak de groenten schoon en snijd ze klein.', 'Stoof ze kort aan.', 'Voeg 1,5 l water en de bouillonblokjes toe en kook 20 minuten.', 'Mix naar smaak.'] },
  { id: 'pasta', naam: 'Pasta met courgette en tomaat', beschrijving: 'Frisse doordeweekse pasta.', minuten: 25, moeilijkheid: 'makkelijk', personen: 2, budget: true,
    ingredienten: [{ id: 'pasta', hoeveelheid: 200, eenheid: 'g' }, { id: 'courgette', hoeveelheid: 1, eenheid: 'stuk' }, { id: 'tomaat', hoeveelheid: 3, eenheid: 'stuk' }, { id: 'kaas', hoeveelheid: 50, eenheid: 'g' }, { id: 'olie', hoeveelheid: 1, eenheid: 'el' }],
    stappen: ['Kook de pasta.', 'Bak de courgette in de olie en voeg de tomaat toe.', 'Meng alles en werk af met kaas.'] },
];
