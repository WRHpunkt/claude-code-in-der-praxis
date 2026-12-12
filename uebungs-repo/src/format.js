// Turns tasks into the lines that "tasks list" prints.
function formatTask(task) {
  const mark = task.done ? '[x]' : '[ ]';
  return `${mark} ${task.id} ${task.title}`;
}

function formatText(tasks) {
  if (tasks.length === 0) return ['No tasks.'];
  return tasks.map(formatTask);
}

module.exports = { formatTask, formatText };
