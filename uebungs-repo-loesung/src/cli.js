const { loadTasks, saveTasks } = require('./store');
const { visibleTasks, matchingTasks, applyLimit } = require('./filter');
const { formatText, formatJson } = require('./format');

const USAGE = [
  'Usage:',
  '  tasks list [--all] [--limit N] [--search TEXT] [--json]',
  '  tasks add <title>',
  '  tasks done <id>',
];

function parseLimit(value) {
  if (value === undefined || !/^-?\d+$/.test(String(value))) {
    throw new Error('--limit needs a whole number');
  }
  const limit = Number(value);
  if (!Number.isSafeInteger(limit)) {
    throw new Error(`--limit needs a whole number, got "${value}"`);
  }
  if (limit < 0 || String(value).startsWith('-')) {
    throw new Error(`--limit must not be negative, got "${value}"`);
  }
  return limit;
}

function parseListOptions(args) {
  const options = { all: false, limit: undefined, search: undefined, json: false };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--all') {
      options.all = true;
    } else if (arg === '--limit') {
      options.limit = parseLimit(args[++i]);
    } else if (arg === '--search') {
      const text = args[++i];
      if (!text || ['--json', '--limit', '--all', '--search'].includes(text)) throw new Error('--search needs a text');
      options.search = text;
    } else if (arg === '--json') {
      options.json = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return options;
}

function runList(args, io) {
  const options = parseListOptions(args);
  const visible = visibleTasks(loadTasks(), options);
  const tasks = applyLimit(matchingTasks(visible, options.search), options.limit);
  const lines = options.json ? formatJson(tasks) : formatText(tasks);
  lines.forEach((line) => io.out(line));
}

function runAdd(args, io) {
  const title = args.join(' ').trim();
  if (!title) throw new Error('Please give the task a title.');
  const tasks = loadTasks();
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  tasks.push({ id, title, done: false });
  saveTasks(tasks);
  io.out(`Added ${id} ${title}`);
}

function runDone(args, io) {
  const id = Number(args[0]);
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error(`No task with id ${args[0]}`);
  task.done = true;
  saveTasks(tasks);
  io.out(`Completed ${id} ${task.title}`);
}

const COMMANDS = { list: runList, add: runAdd, done: runDone };

function main(argv, io) {
  const [command, ...rest] = argv;
  const run = COMMANDS[command];
  if (!run) {
    USAGE.forEach((line) => io.err(line));
    return 1;
  }
  try {
    run(rest, io);
    return 0;
  } catch (error) {
    io.err(`Error: ${error.message}`);
    return 1;
  }
}

module.exports = { main, parseListOptions, parseLimit };
