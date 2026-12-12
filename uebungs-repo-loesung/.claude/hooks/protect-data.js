#!/usr/bin/env node
// PreToolUse hook for Edit|Write.
// Blocks changes to the real task data and to the test fixtures.
// Exit 2 blocks the tool call; the text on stderr goes back to Claude.
const path = require('node:path');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  const event = JSON.parse(input || '{}');
  const file = (event.tool_input && event.tool_input.file_path) || '';
  const root = process.env.CLAUDE_PROJECT_DIR || event.cwd || process.cwd();
  const rel = path.relative(root, path.resolve(root, file)).split(path.sep).join('/');

  if (rel === 'data/tasks.json' || rel.startsWith('tests/fixtures/')) {
    process.stderr.write(
      `Blocked: ${rel} is protected. Work on a copy and point TASKS_FILE at it.\n`
    );
    process.exit(2);
  }
  process.exit(0);
});
