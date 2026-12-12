const test = require('node:test');
const assert = require('node:assert');
const { formatText } = require('../src/format');

test('marks open and completed tasks', () => {
  const lines = formatText([
    { id: 7, title: 'File receipts', done: true },
    { id: 12, title: 'Buy stamps', done: false },
  ]);
  assert.deepStrictEqual(lines, ['[x] 7 File receipts', '[ ] 12 Buy stamps']);
});

test('says so when there is nothing to show', () => {
  assert.deepStrictEqual(formatText([]), ['No tasks.']);
});
