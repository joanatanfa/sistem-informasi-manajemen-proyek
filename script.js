function updateTaskStatus(task, isCompleted) {
  task.status = isCompleted ? "Selesai" : "Sedang Dikerjakan";
  task.updatedAt = new Date().toISOString();
  return task;
}
