#!/usr/bin/env node
// Stop hook: Claude may only finish its turn when the test suite passes.
// Exit 2 sends Claude back to work; the test output on stderr says why.
const { spawnSync } = require('node:child_process');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  const event = JSON.parse(input || '{}');
  // Already sent back once and still failing: let Claude stop and report.
  if (event.stop_hook_active === true) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || event.cwd || process.cwd();
  const result = spawnSync(process.execPath, ['--test'], { cwd: root, encoding: 'utf8' });
  if (result.status === 0) process.exit(0);

  process.stderr.write('The tests fail. Fix them before you finish:\n');
  process.stderr.write((result.stdout || '') + (result.stderr || ''));
  process.exit(2);
});
