import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const { token, showMessage, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchTasks = async (page = 1) => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await api.get('/tasks', {
        params: { search, filter, page, limit: 10 },
      });
      setTasks(response.data.tasks);
      setPagination({ page: response.data.page, pages: response.data.pages, total: response.data.total });
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
      } else {
        showMessage(error?.response?.data?.message || 'Unable to load tasks', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(1);
  }, [token, search, filter]);

  const createTask = async (taskData) => {
    setLoading(true);
    try {
      await api.post('/tasks', taskData);
      showMessage('Task added');
      fetchTasks(1);
      return true;
    } catch (error) {
      showMessage(error?.response?.data?.message || 'Unable to add task', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (taskId, taskData) => {
    setLoading(true);
    try {
      await api.put(`/tasks/${taskId}`, taskData);
      showMessage('Task updated');
      fetchTasks(pagination.page);
      return true;
    } catch (error) {
      showMessage(error?.response?.data?.message || 'Unable to update task', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId) => {
    setLoading(true);
    try {
      await api.delete(`/tasks/${taskId}`);
      showMessage('Task deleted');
      fetchTasks(pagination.page);
    } catch (error) {
      showMessage(error?.response?.data?.message || 'Unable to delete task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (taskId) => {
    setLoading(true);
    try {
      await api.patch(`/tasks/${taskId}/status`);
      fetchTasks(pagination.page);
    } catch (error) {
      showMessage(error?.response?.data?.message || 'Unable to toggle task status', 'error');
    } finally {
      setLoading(false);
    }
  };

  const changePage = (page) => {
    fetchTasks(page);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        search,
        setSearch,
        filter,
        setFilter,
        pagination,
        createTask,
        updateTask,
        deleteTask,
        toggleStatus,
        changePage,
        fetchTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
