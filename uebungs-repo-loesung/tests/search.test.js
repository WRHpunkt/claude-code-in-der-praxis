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

// Exercise the real CLI with the same fixture as the filter tests.
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function list(...args) {
  const bin = path.join(__dirname, '..', 'bin', 'tasks.js');
  const fixture = path.join(__dirname, 'fixtures', 'three-tasks.json');
  const result = spawnSync(process.execPath, [bin, 'list', ...args], {
    env: { ...process.env, TASKS_FILE: fixture },
    encoding: 'utf8',
  });
  if (result.error) throw result.error;
  return result;
}

test('search filters before limit and returns JSON', () => {
  const result = list('--all', '--search', 'PLUMBER', '--limit', '1', '--json');
  assert.strictEqual(result.status, 0, result.stderr);
  assert.deepStrictEqual(JSON.parse(result.stdout), [tasks[2]]);
});

test('completed matches require --all and no matches yield []', () => {
  for (const all of [false, true]) {
    const result = list('--search', 'receipts', '--json', ...(all ? ['--all'] : []));
    assert.strictEqual(result.status, 0, result.stderr);
    assert.deepStrictEqual(JSON.parse(result.stdout), all ? [tasks[0]] : []);
  }
});

test('missing and empty search arguments fail without output on stdout', () => {
  for (const args of [[], [''], ['--json'], ['--all'], ['--limit', '1'], ['--search', 'x']]) {
    const result = list('--search', ...args);
    assert.strictEqual(result.status, 1);
    assert.strictEqual(result.stdout, '');
    assert.match(result.stderr, /--search needs a text/);
  }
});
