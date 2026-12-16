const test = require('node:test');
const assert = require('node:assert');
const { parseLimit } = require('../src/cli');

test('parseLimit accepts zero and positive numbers', () => {
  assert.strictEqual(parseLimit('0'), 0);
  assert.strictEqual(parseLimit('2'), 2);
  assert.strictEqual(parseLimit('9007199254740991'), Number.MAX_SAFE_INTEGER);
});

test('parseLimit rejects a negative number', () => {
  for (const value of ['-1', '-9007199254740992']) {
    assert.throws(() => parseLimit(value), /must not be negative/);
  }
});

test('parseLimit rejects invalid or unsafe input', () => {
  assert.throws(() => parseLimit('9007199254740992'), /whole number/);
  for (const value of ['abc', '', '  ', undefined, '1e1', '0x2', '2.5']) {
    assert.throws(() => parseLimit(value), { message: '--limit needs a whole number' });
  }
});
