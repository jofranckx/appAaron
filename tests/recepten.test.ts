import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RECEPTEN } from '../src/data/recepten';
import { SUGGESTIES } from '../src/data/suggesties';
import { zoekIngredient } from '../src/domain/ingredienten';
import { watKanIkKoken } from '../src/domain/matching';
import { pastBijFilters } from '../src/logic/filters';

const alle = watKanIkKoken(RECEPTEN, [], { allergenen: [], dieet: [] }, '2026-12-26').alle;

test('elk ingrediënt uit recepten en suggesties is bekend', () => {
  for (const id of RECEPTEN.flatMap(r => r.ingredienten.map(i => i.id))) assert.ok(zoekIngredient(id), id);
  for (const s of SUGGESTIES) assert.ok(zoekIngredient(s.naam), s.naam);
});
test('recept-ids zijn uniek', () => assert.equal(new Set(RECEPTEN.map(r => r.id)).size, RECEPTEN.length));
test('vegetarisch toont geen vlees of vis', () => {
  const ids = alle.filter(r => pastBijFilters(r, ['vega'], [])).map(r => r.recept.id);
  for (const id of ['currykip', 'bolognese', 'hamrolletjes', 'zalm']) assert.ok(!ids.includes(id), id);
  assert.ok(ids.includes('stoemp'));
});
test('filters combineren', () => {
  const r = alle.filter(x => pastBijFilters(x, ['snel', 'favoriet'], ['slaatje', 'stoemp']));
  assert.deepEqual(r.map(x => x.recept.id), ['slaatje']);
});
