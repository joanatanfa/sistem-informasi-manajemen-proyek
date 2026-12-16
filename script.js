function updateTaskStatus(task, isCompleted) {
  task.status = isCompleted ? "DONE" : "IN_PROGRESS";
  task.progress = isCompleted ? 100 : 50;
  return task;
}
