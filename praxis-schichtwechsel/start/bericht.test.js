const test = require('node:test');
const assert = require('node:assert/strict');
const { auswahl } = require('./bericht');
const faelle = require('./faelle.json');

test('höchstens zwei Fälle', () => assert.ok(auswahl(faelle).length <= 2));
test('erledigte Fälle fehlen', () => {
  assert.ok(auswahl(faelle, 5).every(f => f.status !== 'erledigt'));
});
