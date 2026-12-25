import type { IngredientInfo } from '../domain/types';

const i = (id: string, naam: string, extra: Partial<IngredientInfo> = {}): IngredientInfo =>
  ({ id, naam, aliassen: [], allergenen: [], ...extra });

export const INGREDIENTEN: IngredientInfo[] = [
  i('ei', 'ei', { aliassen: ['eieren', 'eitjes'], allergenen: ['eieren'], dierlijk: 'dierlijk' }),
  i('melk', 'melk', { aliassen: ['volle melk', 'halfvolle melk'], allergenen: ['melk'], dierlijk: 'dierlijk' }),
  i('kaas', 'geraspte kaas', { aliassen: ['kaas', 'gemalen kaas'], allergenen: ['melk'], etiketNodig: true, dierlijk: 'dierlijk' }),
  i('boter', 'boter', { aliassen: ['roomboter'], allergenen: ['melk'], dierlijk: 'dierlijk' }),
  i('brood', 'brood', { aliassen: ['oud brood', 'sneetjes brood'], allergenen: ['gluten'], kanBevatten: ['sesam', 'soja', 'melk', 'lupine'], etiketNodig: true }),
  i('pasta', 'pasta', { aliassen: ['spaghetti', 'penne', 'macaroni'], allergenen: ['gluten'], kanBevatten: ['eieren'], etiketNodig: true }),
  i('rijst', 'rijst', { aliassen: ['gekookte rijst'] }),
  i('tomaat', 'tomaat', { aliassen: ['tomaten'] }),
  i('ui', 'ui', { aliassen: ['ajuin', 'uien'] }),
  i('wortel', 'wortel', { aliassen: ['wortelen', 'worteltjes'] }),
  i('courgette', 'courgette', { aliassen: ['courgettes'] }),
  i('aardappel', 'aardappel', { aliassen: ['aardappelen', 'patatten'] }),
  i('prei', 'prei'),
  i('olie', 'olijfolie', { aliassen: ['olie'] }),
  i('bouillon', 'bouillonblokje', { aliassen: ['bouillon'], kanBevatten: ['selderij', 'gluten', 'melk', 'soja'], etiketNodig: true }),
];
