const test = require('node:test');
const assert = require('node:assert/strict');
const { auswahl } = require('./bericht');
const { readFileSync } = require('node:fs');
function frischeFaelle() {
  return JSON.parse(readFileSync(require.resolve('./faelle.json'), 'utf8'));
}

test('höchstens zwei Fälle', () => assert.ok(auswahl(frischeFaelle()).length <= 2));
test('erledigte Fälle fehlen', () => {
  assert.ok(auswahl(frischeFaelle(), 5).every(f => f.status !== 'erledigt'));
});

test('die zwei dringendsten offenen Fälle in Arbeitsreihenfolge', () => {
  assert.deepEqual(auswahl(frischeFaelle()).map(f => f.id), ['T-45', 'T-44']);
});
test('wartende Fälle bleiben auch bei freien Plätzen außen vor', () => {
  assert.deepEqual(auswahl(frischeFaelle(), 5).map(f => f.id), ['T-45', 'T-44', 'T-41']);
});
test('bei gleicher Priorität gilt die Eingangsreihenfolge', () => {
  const reihe = ['B', 'A', 'C'].map(id => ({ id, status: 'offen', prioritaet: 2 }));
  assert.deepEqual(auswahl(reihe).map(f => f.id), ['B', 'A']);
});
test('keine offenen Fälle ergeben eine leere Liste', () => {
  assert.deepEqual(auswahl(frischeFaelle().filter(f => f.status !== 'offen')), []);
});
test('die Eingabedaten bleiben unverändert', () => {
  const faelle = frischeFaelle();
  const kopie = structuredClone(faelle);
  auswahl(kopie);
  assert.deepEqual(kopie, faelle);
});
