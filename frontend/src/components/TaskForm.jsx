import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';

const TaskForm = ({ editingTask, setEditingTask }) => {
  const { createTask, updateTask, loading } = useTasks();
  const [formData, setFormData] = useState({ title: '', description: '' });

  useEffect(() => {
    if (editingTask) {
      setFormData({ title: editingTask.title, description: editingTask.description });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ title: '', description: '' });
    setEditingTask(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingTask) {
      await updateTask(editingTask._id, formData);
    } else {
      await createTask(formData);
    }
    resetForm();
  };

  return (
    <div className="task-form-card">
      <h2>{editingTask ? 'Edit task' : 'Add new task'}</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <label>
          Title
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Task title"
            required
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Task details (optional)"
          />
        </label>
        <div className="task-form-actions">
          <button type="submit" className="primary-button" disabled={loading}>
            {editingTask ? (loading ? 'Updating...' : 'Update Task') : loading ? 'Adding...' : 'Add Task'}
          </button>
          {editingTask && (
            <button type="button" className="secondary-button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
