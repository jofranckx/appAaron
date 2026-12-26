import { test } from 'node:test';
import assert from 'node:assert/strict';
import { watKanIkKoken } from '../src/domain/matching';
import { controleer } from '../src/domain/allergenen';
import { RECEPTEN } from '../src/data/recepten';
import type { VoorraadItem, Profiel } from '../src/domain/types';

const item = (naam: string, hoeveelheid: number, eenheid: VoorraadItem['eenheid'] = 'stuk', vervaldatum?: string): VoorraadItem =>
  ({ id: naam, naam, hoeveelheid, eenheid, vervaldatum, locatie: 'koelkast' });
const geen: Profiel = { allergenen: [], dieet: [] };
const nu = '2026-12-25';
const recept = (id: string) => RECEPTEN.find(r => r.id === id)!;
const huis = [item('eieren', 6), item('ajuin', 2), item('tomaten', 3, 'stuk', '2026-12-26'), item('olie', 1, 'l')];

test('alles in huis, met aliassen en andere eenheden', () => {
  assert.equal(watKanIkKoken(RECEPTEN, huis, geen, nu).allesInHuis[0]?.recept.id, 'omelet');
});
test('rode recepten worden nooit getoond', () => {
  const r = watKanIkKoken(RECEPTEN, huis, { allergenen: ['eieren'], dieet: [] }, nu);
  assert.ok([...r.allesInHuis, ...r.bijna, ...r.restjes].every(x => x.recept.id !== 'omelet'));
});
test('vervangers worden ook gecontroleerd', () => {
  const r = { ...recept('omelet'), ingredienten: [{ id: 'olie', hoeveelheid: 1, eenheid: 'el' as const, vervangers: ['boter'] }] };
  assert.equal(controleer(r, { allergenen: ['melk'], dieet: [] }).status, 'rood');
});
test('onzekere samenstelling geeft oranje', () => {
  assert.equal(controleer(recept('soep'), { allergenen: ['selderij'], dieet: [] }).status, 'oranje');
});
test('vervallen producten tellen niet mee', () => {
  const oud = [...huis.slice(1), item('eieren', 6, 'stuk', '2026-12-24')];
  assert.equal(watKanIkKoken(RECEPTEN, oud, geen, nu).allesInHuis.length, 0);
});
test('op het lijstje komt alleen wat je tekort komt', () => {
  const r = watKanIkKoken(RECEPTEN, [item('ei', 3), ...huis.slice(1)], geen, nu).bijna.find(x => x.recept.id === 'omelet')!;
  assert.equal(r.ontbrekend[0]?.hoeveelheid, 1);
});
