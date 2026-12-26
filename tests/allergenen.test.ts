import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RECEPTEN } from '../src/data/recepten';
import { controleer, pastBijDieet } from '../src/domain/allergenen';
import { zoekIngredient } from '../src/domain/ingredienten';
import { watKanIkKoken } from '../src/domain/matching';
import { ALLERGENEN } from '../src/domain/types';
import { laadProfiel } from '../src/storage/opslag';

test('voor elk allergeen verschijnt nooit een recept dat het bevat', () => {
  for (const a of ALLERGENEN) {
    const r = watKanIkKoken(RECEPTEN, [], { allergenen: [a], dieet: [] }, '2026-12-26').alle;
    for (const x of r) for (const i of x.recept.ingredienten) assert.ok(!zoekIngredient(i.id)!.allergenen.includes(a), `${x.recept.id} ${a}`);
  }
});
test('lactose en glutenvrij sluiten melk en gluten uit', () => {
  const p = { allergenen: [], dieet: [], intoleranties: ['lactose' as const, 'gluten' as const] };
  for (const id of ['stoemp', 'bolognese']) assert.equal(controleer(RECEPTEN.find(r => r.id === id)!, p).status, 'rood');
});
test('koolhydraatarm en veganistisch', () => {
  const vind = (id: string) => RECEPTEN.find(r => r.id === id)!;
  assert.equal(pastBijDieet(vind('stoemp'), { allergenen: [], dieet: ['koolhydraatarm'] }), false);
  assert.equal(pastBijDieet(vind('omelet'), { allergenen: [], dieet: ['veganistisch'] }), false);
  assert.equal(pastBijDieet(vind('tomatensoep'), { allergenen: [], dieet: ['veganistisch'] }), true);
});
test('onleesbaar profiel wordt gemeld, niet genegeerd', () => {
  for (const t of ['{kapot', '{"allergenen":["x"]}']) assert.equal(laadProfiel({ getItem: () => t, setItem() {} }).fout, true);
});
