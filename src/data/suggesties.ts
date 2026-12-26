import type { Categorie, Eenheid, Locatie } from '../domain/types';
export interface Suggestie { naam: string; categorie: Categorie; eenheid: Eenheid; locatie: Locatie }
const s = (naam: string, categorie: Categorie, eenheid: Eenheid = 'stuk', locatie: Locatie = 'koelkast'): Suggestie => ({ naam, categorie, eenheid, locatie });
export const SUGGESTIES: Suggestie[] = [
  s('ei','Eieren'), s('melk','Zuivel','ml'), s('boter','Zuivel','g'), s('geraspte kaas','Zuivel','g'), s('yoghurt','Zuivel','g'),
  s('tomaat','Groenten'), s('ui','Groenten','stuk','voorraadkast'), s('wortel','Groenten'), s('courgette','Groenten'), s('prei','Groenten'),
  s('aardappel','Groenten','stuk','voorraadkast'), s('paprika','Groenten'), s('champignons','Groenten','g'), s('sla','Groenten'),
  s('appel','Fruit'), s('banaan','Fruit','stuk','voorraadkast'), s('citroen','Fruit'),
  s('kippenfilet','Vlees','g'), s('gehakt','Vlees','g'), s('ham','Vlees','g'), s('zalmfilet','Vis','g','diepvries'),
  s('brood','Brood','stuk','voorraadkast'), s('pasta','Pasta en rijst','g','voorraadkast'), s('rijst','Pasta en rijst','g','voorraadkast'),
  s('tomaten in blik','Conserven','g','voorraadkast'), s('olijfolie','Sauzen','ml','voorraadkast'), s('mayonaise','Sauzen','g'),
  s('peper','Kruiden','g','voorraadkast'), s('currypoeder','Kruiden','g','voorraadkast'), s('bouillonblokje','Overige','stuk','voorraadkast'), s('diepvrieserwten','Groenten','g','diepvries'),
];
