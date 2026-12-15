#!/usr/bin/env node
// PreToolUse hook for Edit|Write.
// Blocks changes to the real task data and to the test fixtures.
// Exit 2 blocks the tool call; the text on stderr goes back to Claude.
const path = require('node:path');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  let event;
  try {
    event = JSON.parse(input);
    if (!event || typeof event !== 'object' || Array.isArray(event)) throw Error();
  } catch {
    process.stderr.write('Invalid hook input. Check the event before continuing.\n');
    process.exit(2);
  }
  function invalid() {
    process.stderr.write('Invalid hook input. Check the event before continuing.\n');
    process.exit(2);
  }
  const valid = value => typeof value === 'string' && value.trim() && !value.includes('\0');
  if (event.cwd !== undefined && (!valid(event.cwd) || !path.isAbsolute(event.cwd))) invalid();
  const file = event.tool_input?.file_path;
  if (!valid(file)) invalid();
  const root = process.env.CLAUDE_PROJECT_DIR || event.cwd || process.cwd();
  const rel = path.relative(root, path.resolve(root, file)).split(path.sep).join('/');

  const key = rel.toLowerCase();
  if (key.startsWith('data/') || key.startsWith('tests/fixtures/')) {
    process.stderr.write(
      `Blocked: ${rel} is protected. Work on a copy and point TASKS_FILE at it.\n`
    );
    process.exit(2);
  }
  process.exit(0);
});
