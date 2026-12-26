import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bewaarVoorraad, laadVoorraad } from '../src/storage/opslag';

const nep = () => { const m = new Map<string, string>(); return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };

test('voorraad blijft bewaard', () => {
  const s = nep();
  const items = [{ id: '1', naam: 'ei', hoeveelheid: 6, eenheid: 'stuk' as const, locatie: 'koelkast' as const }];
  bewaarVoorraad(items, s);
  assert.deepEqual(laadVoorraad(s), items);
});
test('beschadigde gegevens krijgen een reservekopie', () => {
  const s = nep(); s.setItem('frigochef.voorraad.v1', '{kapot');
  assert.deepEqual(laadVoorraad(s), []);
  assert.equal(s.m.get('frigochef.voorraad.v1.reservekopie'), '{kapot');
});
