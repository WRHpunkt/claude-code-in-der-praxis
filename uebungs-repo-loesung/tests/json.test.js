const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const BIN = path.join(__dirname, '..', 'bin', 'tasks.js');
const FIXTURE = path.join(__dirname, 'fixtures', 'three-tasks.json');

function run(...args) {
  const r = spawnSync(process.execPath, [BIN, ...args], {
    env: { ...process.env, TASKS_FILE: FIXTURE },
    encoding: 'utf8',
  });
  return { code: r.status, out: r.stdout, err: r.stderr };
}

test('list --json prints the open tasks as JSON', () => {
  const { formatJson } = require('../src/format');
  const task = { id: 12, title: 'Buy stamps', done: false, extra: 'internal' };
  assert.deepStrictEqual(JSON.parse(formatJson([task]).join('\n')), [
    { id: 12, title: 'Buy stamps', done: false },
  ]);
  const { code, out } = run('list', '--json');
  assert.strictEqual(code, 0);
  assert.deepStrictEqual(JSON.parse(out), [
    { id: 12, title: 'Buy stamps', done: false },
    { id: 19, title: 'Call the plumber', done: false },
  ]);
});

test('list --json --all includes completed tasks', () => {
  const ids = JSON.parse(run('list', '--json', '--all').out).map((t) => t.id);
  assert.deepStrictEqual(ids, [7, 12, 19]);
  for (const all of [false, true]) {
    const result = run('list', '--json', '--limit', '2', ...(all ? ['--all'] : []));
    assert.strictEqual(result.code, 0, result.err);
    assert.deepStrictEqual(JSON.parse(result.out).map((t) => t.id), all ? [7, 12] : [12, 19]);
  }
});

test('list --json prints [] when nothing is left', () => {
  assert.deepStrictEqual(JSON.parse(run('list', '--json', '--limit', '0').out), []);
});

test('text output is unchanged without --json', () => {
  assert.strictEqual(run('list').out, '[ ] 12 Buy stamps\n[ ] 19 Call the plumber\n');
});
