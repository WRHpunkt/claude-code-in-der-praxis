// Decides which tasks "tasks list" shows.
// Without --all, completed tasks are hidden.
function visibleTasks(tasks, { all = false } = {}) {
  if (all) return tasks.slice();
  return tasks.filter((task) => !task.done);
}

// Keeps tasks whose title contains `text`, ignoring case.
function matchingTasks(tasks, text) {
  if (text === undefined) return tasks;
  const needle = text.toLowerCase();
  return tasks.filter((task) => task.title.toLowerCase().includes(needle));
}

// Keeps the first `limit` tasks. undefined means "no limit".
function applyLimit(tasks, limit) {
  if (limit === undefined) return tasks;
  return tasks.slice(0, limit);
}

module.exports = { visibleTasks, matchingTasks, applyLimit };
