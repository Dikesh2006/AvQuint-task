import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const { user, message } = useAuth();
  const { tasks, loading, search, setSearch, filter, setFilter, pagination, changePage } = useTasks();
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = useMemo(() => tasks, [tasks]);

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Hi, {user?.name}</h1>
          <p>Manage your tasks and stay productive.</p>
        </div>
        <div className="dashboard-actions">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title"
            className="search-input"
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="select-filter">
            <option value="all">All tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {message && <div className={`toast ${message.type}`}>{message.text}</div>}

      <div className="dashboard-grid">
        <div className="task-form-panel">
          <TaskForm editingTask={editingTask} setEditingTask={setEditingTask} />
        </div>
        <div className="task-list-panel">
          <div className="task-list-header">
            <h2>Your Tasks</h2>
            <p>{tasks.length} tasks found</p>
          </div>

          {loading ? (
            <div className="loading-card">Loading tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-card">No tasks found. Add one to get started.</div>
          ) : (
            <div className="task-grid">
              {filteredTasks.map((task) => (
                <TaskCard key={task._id} task={task} setEditingTask={setEditingTask} />
              ))}
            </div>
          )}

          <div className="pagination-controls">
            <button onClick={() => changePage(Math.max(1, pagination.page - 1))} disabled={pagination.page === 1}>
              Previous
            </button>
            <span>
              Page {pagination.page} of {pagination.pages}
            </span>
            <button onClick={() => changePage(Math.min(pagination.pages, pagination.page + 1))} disabled={pagination.page === pagination.pages}>
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
