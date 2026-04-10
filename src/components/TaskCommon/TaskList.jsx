import { useCallback, useEffect, useState } from 'react';
import TaskCard from './TaskCard';
import {
  getTasksByStatus,
  deleteTask,
  duplicateTask,
  updateTask,
  restoreTask,
  deleteTaskPermanently,
} from './services/tasks';

export default function TaskList({ status, refreshKey = 0 }) {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(() => {
    setIsLoading(true);
    getTasksByStatus(status)
      .then(setTasks)
      .finally(() => setIsLoading(false));
  }, [status]);

  useEffect(() => {
    refresh();
  }, [refresh, refreshKey]);

  const handleDelete = (id) => deleteTask(id).then(refresh);
  const handleDuplicate = (id) => duplicateTask(id).then(refresh);
  const handleEdit = (updatedTask) => updateTask(updatedTask.id, updatedTask).then(refresh);
  const handleRestore = (id) => restoreTask(id).then(refresh);
  const handlePermanentDelete = (id) => deleteTaskPermanently(id).then(refresh);

  if (isLoading) return <div className="loader-con">Loading...</div>;

  return (
    <div className="task-items-con">
      {tasks.length ? (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={status === 'Trash' ? { ...task, status: 'Trash' } : task}
            onDelete={handleDelete}
            onDuplicate={handleDuplicate}
            onEdit={handleEdit}
            onRestore={handleRestore}
            onPermanentDelete={handlePermanentDelete}
          />
        ))
      ) : (
        <p>No tasks for this status.</p>
      )}
    </div>
  );
}
