function updateTaskStatus(task, isCompleted) {
  task.status = isCompleted ? "Selesai" : "Sedang Dikerjakan";
  task.statusCode = isCompleted ? "DONE" : "IN_PROGRESS";
  task.progress = isCompleted ? 100 : 50;
  task.updatedAt = new Date().toISOString();
  return task;
}
