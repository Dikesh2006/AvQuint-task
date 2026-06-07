import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('task_manager_token') || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('task_manager_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (token) {
      setToken(token);
    }
  }, []);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      await api.post('/auth/register', payload);
      showMessage('Registration successful. Please login.');
      return true;
    } catch (error) {
      showMessage(error?.response?.data?.message || 'Registration failed', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', payload);
      const { token: authToken, user: userData } = response.data;
      localStorage.setItem('task_manager_token', authToken);
      localStorage.setItem('task_manager_user', JSON.stringify(userData));
      setToken(authToken);
      setUser(userData);
      showMessage('Welcome back!');
      return true;
    } catch (error) {
      showMessage(error?.response?.data?.message || 'Login failed', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('task_manager_token');
    localStorage.removeItem('task_manager_user');
    setUser(null);
    setToken('');
    showMessage('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, message, register, login, logout, showMessage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
