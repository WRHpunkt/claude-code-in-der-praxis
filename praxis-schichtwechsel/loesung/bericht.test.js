const test = require('node:test');
const assert = require('node:assert/strict');
const { auswahl } = require('./bericht');
const faelle = require('./faelle.json');

test('höchstens zwei Fälle', () => assert.ok(auswahl(faelle).length <= 2));
test('erledigte Fälle fehlen', () => {
  assert.ok(auswahl(faelle, 5).every(f => f.status !== 'erledigt'));
});

test('die zwei dringendsten offenen Fälle in Arbeitsreihenfolge', () => {
  assert.deepEqual(auswahl(faelle).map(f => f.id), ['T-45', 'T-44']);
});
test('wartende Fälle bleiben auch bei freien Plätzen außen vor', () => {
  assert.deepEqual(auswahl(faelle, 5).map(f => f.id), ['T-45', 'T-44', 'T-41']);
});
test('bei gleicher Priorität gilt die Eingangsreihenfolge', () => {
  const reihe = ['B', 'A', 'C'].map(id => ({ id, status: 'offen', prioritaet: 2 }));
  assert.deepEqual(auswahl(reihe).map(f => f.id), ['B', 'A']);
});
test('keine offenen Fälle ergeben eine leere Liste', () => {
  assert.deepEqual(auswahl(faelle.filter(f => f.status !== 'offen')), []);
});
test('die Eingabedaten bleiben unverändert', () => {
  const kopie = structuredClone(faelle);
  auswahl(kopie);
  assert.deepEqual(kopie, faelle);
});
