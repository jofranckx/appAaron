import { test } from 'node:test';
import assert from 'node:assert/strict';
import { maakReservekopie, zetTerug } from '../src/storage/reservekopie';

const nep = (start: Record<string, string> = {}) => { const m = new Map(Object.entries(start));
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const profiel = JSON.stringify({ allergenen: ['melk'], dieet: [], intoleranties: [] });

test('bewaren en terugzetten', () => {
  const doel = nep();
  assert.equal(zetTerug(maakReservekopie(nep({ 'frigochef.profiel.v1': profiel })), doel), true);
  assert.equal(doel.m.get('frigochef.profiel.v1'), profiel);
});
test('fout bestand verandert niets', () => {
  const doel = nep({ 'frigochef.profiel.v1': profiel });
  for (const t of ['x', '{}', '{"app":"frigochef","gegevens":{"frigochef.voorraad.v1":"[1]"}}', '{"app":"frigochef","gegevens":{"frigochef.profiel.v1":"kapot"}}'])
    assert.equal(zetTerug(t, doel), false, t);
  assert.equal(doel.m.get('frigochef.profiel.v1'), profiel);
});
