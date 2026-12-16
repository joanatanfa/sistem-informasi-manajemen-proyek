function updateTaskStatus(task, isCompleted) {
<<<<<<< HEAD
  task.status = isCompleted ? "Selesai" : "Sedang Dikerjakan";
  task.updatedAt = new Date().toISOString();
=======
  task.status = isCompleted ? "DONE" : "IN_PROGRESS";
  task.progress = isCompleted ? 100 : 50;
>>>>>>> conflict-status-b
  return task;
}
