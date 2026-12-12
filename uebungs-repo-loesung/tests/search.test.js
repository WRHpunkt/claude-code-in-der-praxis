const test = require('node:test');
const assert = require('node:assert');
const { matchingTasks } = require('../src/filter');
const tasks = require('./fixtures/three-tasks.json');

test('search ignores upper and lower case', () => {
  assert.deepStrictEqual(matchingTasks(tasks, 'STAMPS').map((t) => t.id), [12]);
});

test('no search text keeps every task', () => {
  assert.strictEqual(matchingTasks(tasks, undefined).length, 3);
});

test('search without a hit returns an empty list', () => {
  assert.deepStrictEqual(matchingTasks(tasks, 'holiday'), []);
});
