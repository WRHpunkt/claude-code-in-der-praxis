const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const BIN = path.join(__dirname, '..', 'bin', 'tasks.js');
const FIXTURE = path.join(__dirname, 'fixtures', 'three-tasks.json');

function run(...args) {
  const result = spawnSync(process.execPath, [BIN, ...args], {
    env: { ...process.env, TASKS_FILE: FIXTURE },
    encoding: 'utf8',
  });
  return { code: result.status, out: result.stdout, err: result.stderr };
}

test('list hides completed tasks', () => {
  const { code, out } = run('list');
  assert.strictEqual(code, 0);
  assert.strictEqual(out, '[ ] 12 Buy stamps\n[ ] 19 Call the plumber\n');
});

test('list --all shows every task', () => {
  const { out } = run('list', '--all');
  assert.match(out, /\[x\] 7 File receipts/);
  assert.strictEqual(out.trim().split('\n').length, 3);
});

test('list --limit 1 shows one task', () => {
  const { out } = run('list', '--limit', '1');
  assert.strictEqual(out, '[ ] 12 Buy stamps\n');
});

test('an unknown option is an error', () => {
  const { code, err } = run('list', '--bogus');
  assert.strictEqual(code, 1);
  assert.match(err, /Unknown option: --bogus/);
});
