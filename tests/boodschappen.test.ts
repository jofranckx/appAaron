import { test } from 'node:test';
import assert from 'node:assert/strict';
import { totaal, voegToe } from '../src/logic/boodschappen';
import { laadBoodschappen } from '../src/storage/opslag';

test('hetzelfde recept telt niet dubbel, twee recepten wel samen', () => {
  let l = voegToe([], 'ui', 1, 'stuk', 'soep');
  l = voegToe(l, 'ui', 1, 'stuk', 'soep');
  l = voegToe(l, 'ui', 2, 'stuk', 'omelet');
  assert.equal(l.length, 1); assert.equal(totaal(l[0]!), 3); assert.equal(l[0]!.categorie, 'Groenten');
});
test('afgevinkt product wordt niet aangevuld', () => {
  const l = voegToe([], 'melk', 1, 'l').map(b => ({ ...b, klaar: true }));
  assert.equal(voegToe(l, 'melk', 1, 'l').length, 2);
});
test('beschadigde lijst crasht niet', () => assert.deepEqual(laadBoodschappen({ getItem: () => '[null]', setItem() {} }), []));
