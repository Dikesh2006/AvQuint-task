import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, token } = useAuth();
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="brand">
        <Link to="/dashboard">TaskManager</Link>
      </div>
      <nav className="nav-links">
        {token ? (
          <>
            <span className="nav-user">{user?.name}</span>
            <button className="link-button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className={location.pathname === '/login' ? 'active' : ''} to="/login">
              Login
            </Link>
            <Link className={location.pathname === '/register' ? 'active' : ''} to="/register">
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
