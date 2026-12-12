const { loadTasks, saveTasks } = require('./store');
const { visibleTasks, applyLimit } = require('./filter');
const { formatText } = require('./format');

const USAGE = [
  'Usage:',
  '  tasks list [--all] [--limit N]',
  '  tasks add <title>',
  '  tasks done <id>',
];

function parseLimit(value) {
  const limit = Number(value);
  if (!Number.isInteger(limit)) {
    throw new Error(`--limit needs a whole number, got "${value}"`);
  }
  return limit;
}

function parseListOptions(args) {
  const options = { all: false, limit: undefined };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--all') {
      options.all = true;
    } else if (arg === '--limit') {
      options.limit = parseLimit(args[++i]);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return options;
}

function runList(args, io) {
  const options = parseListOptions(args);
  const tasks = applyLimit(visibleTasks(loadTasks(), options), options.limit);
  formatText(tasks).forEach((line) => io.out(line));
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
