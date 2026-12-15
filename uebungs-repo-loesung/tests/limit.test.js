const test = require('node:test');
const assert = require('node:assert');
const { parseLimit } = require('../src/cli');

test('parseLimit accepts zero and positive numbers', () => {
  assert.strictEqual(parseLimit('0'), 0);
  assert.strictEqual(parseLimit('2'), 2);
});

test('parseLimit rejects a negative number', () => {
  assert.throws(() => parseLimit('-1'), /must not be negative/);
});

test('parseLimit rejects text', () => {
  for (const value of ['abc', '', '  ', undefined]) {
    assert.throws(() => parseLimit(value), /whole number/);
  }
});
