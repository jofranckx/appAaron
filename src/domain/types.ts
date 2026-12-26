export const ALLERGENEN = ['gluten','schaaldieren','eieren','vis','pinda','soja','melk','noten','selderij','mosterd','sesam','sulfiet','lupine','weekdieren'] as const;
export type Allergeen = (typeof ALLERGENEN)[number];
export type Dieet = 'vegetarisch' | 'veganistisch' | 'pescotarisch' | 'koolhydraatarm';
export type Intolerantie = 'lactose' | 'gluten';
export type Eenheid = 'g' | 'kg' | 'ml' | 'l' | 'stuk' | 'el' | 'tl';
export type Locatie = 'koelkast' | 'diepvries' | 'voorraadkast';

export interface IngredientInfo {
  id: string;
  naam: string;
  aliassen: string[];
  allergenen: Allergeen[];
  kanBevatten?: Allergeen[];
  /** Samenstelling verschilt per merk: altijd het etiket controleren. */
  etiketNodig?: boolean;
  dierlijk?: 'vlees' | 'vis' | 'dierlijk';
  koolhydraatrijk?: boolean;
}

export const CATEGORIEEN = ['Groenten','Fruit','Vlees','Vis','Zuivel','Eieren','Brood','Pasta en rijst','Conserven','Sauzen','Kruiden','Overige'] as const;
export type Categorie = (typeof CATEGORIEEN)[number];

export interface VoorraadItem {
  id: string;
  naam: string;
  categorie?: Categorie;
  hoeveelheid: number;
  eenheid: Eenheid;
  locatie: Locatie;
  aankoopdatum?: string; // JJJJ-MM-DD
  vervaldatum?: string;  // JJJJ-MM-DD
}

export interface ReceptIngredient {
  id: string;
  hoeveelheid: number;
  eenheid: Eenheid;
  vervangers?: string[];
}

export interface Recept {
  id: string;
  naam: string;
  beschrijving: string;
  minuten: number;
  moeilijkheid: 'makkelijk' | 'gemiddeld' | 'moeilijk';
  personen: number;
  budget: boolean;
  ingredienten: ReceptIngredient[];
  stappen: string[];
}

export interface Profiel {
  allergenen: Allergeen[];
  dieet: Dieet[];
  intoleranties?: Intolerantie[];
}
