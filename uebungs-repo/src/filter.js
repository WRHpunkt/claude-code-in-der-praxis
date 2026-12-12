// Decides which tasks "tasks list" shows.
// Without --all, completed tasks are hidden.
function visibleTasks(tasks, { all = false } = {}) {
  if (all) return tasks.slice();
  return tasks.filter((task) => !task.done);
}

// Keeps the first `limit` tasks. undefined means "no limit".
function applyLimit(tasks, limit) {
  if (limit === undefined) return tasks;
  return tasks.slice(0, limit);
}

module.exports = { visibleTasks, applyLimit };
