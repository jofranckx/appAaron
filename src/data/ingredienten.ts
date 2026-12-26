import type { IngredientInfo } from '../domain/types';

const i = (id: string, naam: string, extra: Partial<IngredientInfo> = {}): IngredientInfo =>
  ({ id, naam, aliassen: [], allergenen: [], ...extra });

export const INGREDIENTEN: IngredientInfo[] = [
  i('ei', 'ei', { aliassen: ['eieren', 'eitjes'], allergenen: ['eieren'], dierlijk: 'dierlijk' }),
  i('melk', 'melk', { aliassen: ['volle melk', 'halfvolle melk'], allergenen: ['melk'], dierlijk: 'dierlijk' }),
  i('kaas', 'geraspte kaas', { aliassen: ['kaas', 'gemalen kaas'], allergenen: ['melk'], kanBevatten: ['eieren'], etiketNodig: true, dierlijk: 'dierlijk' }),
  i('boter', 'boter', { aliassen: ['roomboter'], allergenen: ['melk'], dierlijk: 'dierlijk' }),
  i('brood', 'brood', { koolhydraatrijk: true, aliassen: ['oud brood', 'sneetjes brood'], allergenen: ['gluten'], kanBevatten: ['sesam', 'soja', 'melk', 'lupine', 'eieren', 'noten'], etiketNodig: true }),
  i('pasta', 'pasta', { koolhydraatrijk: true, aliassen: ['spaghetti', 'penne', 'macaroni'], allergenen: ['gluten'], kanBevatten: ['eieren'], etiketNodig: true }),
  i('rijst', 'rijst', { koolhydraatrijk: true, aliassen: ['gekookte rijst'] }),
  i('tomaat', 'tomaat', { aliassen: ['tomaten'] }),
  i('ui', 'ui', { aliassen: ['ajuin', 'uien'] }),
  i('wortel', 'wortel', { aliassen: ['wortelen', 'worteltjes'] }),
  i('courgette', 'courgette', { aliassen: ['courgettes'] }),
  i('aardappel', 'aardappel', { koolhydraatrijk: true, aliassen: ['aardappelen', 'patatten'] }),
  i('prei', 'prei'),
  i('olie', 'olijfolie', { aliassen: ['olie'] }),
  i('bouillon', 'bouillonblokje', { aliassen: ['bouillon'], kanBevatten: ['selderij', 'gluten', 'melk', 'soja', 'eieren', 'mosterd'], etiketNodig: true }),
  i('yoghurt', 'yoghurt', { aliassen: ['natuuryoghurt'], allergenen: ['melk'], etiketNodig: true, dierlijk: 'dierlijk' }),
  i('paprika', 'paprika', { aliassen: ["paprika's"] }),
  i('champignons', 'champignons', { aliassen: ['champignon'] }),
  i('sla', 'sla'),
  i('appel', 'appel', { aliassen: ['appels'] }),
  i('banaan', 'banaan', { koolhydraatrijk: true, aliassen: ['bananen'] }),
  i('citroen', 'citroen'),
  i('kip', 'kippenfilet', { aliassen: ['kip'], dierlijk: 'vlees' }),
  i('gehakt', 'gehakt', { kanBevatten: ['gluten', 'eieren', 'soja', 'melk', 'selderij', 'mosterd', 'sulfiet'], etiketNodig: true, dierlijk: 'vlees' }),
  i('ham', 'ham', { kanBevatten: ['gluten', 'soja', 'melk', 'selderij', 'mosterd', 'sulfiet'], etiketNodig: true, dierlijk: 'vlees' }),
  i('zalm', 'zalmfilet', { aliassen: ['zalm'], allergenen: ['vis'], dierlijk: 'vis' }),
  i('tomatenblik', 'tomaten in blik', { aliassen: ['tomatenblokjes'] }),
  i('mayonaise', 'mayonaise', { allergenen: ['eieren'], kanBevatten: ['mosterd', 'sulfiet'], etiketNodig: true, dierlijk: 'dierlijk' }),
  i('peper', 'peper'),
  i('erwten', 'diepvrieserwten', { aliassen: ['erwten', 'erwtjes'] }),
  i('curry', 'currypoeder', { aliassen: ['curry'], kanBevatten: ['mosterd', 'selderij'], etiketNodig: true }),
];
