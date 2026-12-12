const test = require('node:test');
const assert = require('node:assert');
const { visibleTasks, applyLimit } = require('../src/filter');
const tasks = require('./fixtures/three-tasks.json');

test('hides completed tasks by default', () => {
  const ids = visibleTasks(tasks).map((t) => t.id);
  assert.deepStrictEqual(ids, [12, 19]);
});

test('shows completed tasks with all: true', () => {
  const ids = visibleTasks(tasks, { all: true }).map((t) => t.id);
  assert.deepStrictEqual(ids, [7, 12, 19]);
});

test('applyLimit keeps the first tasks', () => {
  assert.strictEqual(applyLimit(tasks, 2).length, 2);
});
