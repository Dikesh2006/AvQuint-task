import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, message } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;
    const success = await login(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p>Login to manage your tasks securely.</p>

        {message && <div className={`toast ${message.type}`}>{message.text}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </label>
          <button type="submit" disabled={loading} className="primary-button">
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="small-text">
          Don&#39;t have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
