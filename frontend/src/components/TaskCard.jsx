import { useTasks } from '../context/TaskContext';

const TaskCard = ({ task, setEditingTask }) => {
  const { deleteTask, toggleStatus } = useTasks();

  return (
    <article className={`task-card ${task.status}`}> 
      <div className="task-card-meta">
        <h3>{task.title}</h3>
        <span className={`status-badge ${task.status}`}>{task.status}</span>
      </div>
      <p>{task.description || 'No description added yet.'}</p>
      <div className="task-card-actions">
        <button className="status-button" onClick={() => toggleStatus(task._id)}>
          {task.status === 'pending' ? 'Mark Completed' : 'Mark Pending'}
        </button>
        <button className="edit-button" onClick={() => setEditingTask(task)}>
          Edit
        </button>
        <button className="delete-button" onClick={() => deleteTask(task._id)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
