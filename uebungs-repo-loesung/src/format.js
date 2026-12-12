// Turns tasks into the lines that "tasks list" prints.
function formatTask(task) {
  const mark = task.done ? '[x]' : '[ ]';
  return `${mark} ${task.id} ${task.title}`;
}

function formatText(tasks) {
  if (tasks.length === 0) return ['No tasks.'];
  return tasks.map(formatTask);
}

// Machine-readable output: one JSON array, also when it is empty.
function formatJson(tasks) {
  const plain = tasks.map(({ id, title, done }) => ({ id, title, done }));
  return [JSON.stringify(plain, null, 2)];
}

module.exports = { formatTask, formatText, formatJson };
