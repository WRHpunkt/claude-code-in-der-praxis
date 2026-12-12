const fs = require('node:fs');
const path = require('node:path');

// Which file holds the tasks: TASKS_FILE wins, otherwise data/tasks.json.
function dataFile() {
  return process.env.TASKS_FILE || path.join(__dirname, '..', 'data', 'tasks.json');
}

function loadTasks(file = dataFile()) {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function saveTasks(tasks, file = dataFile()) {
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2) + '\n');
}

module.exports = { dataFile, loadTasks, saveTasks };
