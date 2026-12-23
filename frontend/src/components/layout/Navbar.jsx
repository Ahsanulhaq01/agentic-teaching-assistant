import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, toggleRole, logout } = useApp();

  const isActive = path => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleLogout = async () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');

    if (!confirmLogout) return;

    const success = await logout();

    navigate('/login');

    if (success) {
      toast.success('Logged out successfully!');
    } else {
      toast.error('Server logout failed. You have been signed out locally.');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand-logo" aria-label="Agentic TA Home">
          <span className="brand-icon" aria-hidden="true">
            TA
          </span>
          <span>Agentic TA</span>
        </Link>

        <nav className="nav-links" aria-label="Main Navigation">
          <Link
            to="/dashboard"
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link
            to="/topics"
            className={`nav-link ${isActive('/topics') ? 'active' : ''}`}
          >
            Topics
          </Link>
          <Link
            to="/problems"
            className={`nav-link ${isActive('/problems') ? 'active' : ''}`}
          >
            Problems
          </Link>
          <Link
            to="/chat"
            className={`nav-link ${isActive('/chat') ? 'active' : ''}`}
          >
            AI Tutor Chat
          </Link>
          <Link
            to="/admin"
            className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
          >
            Admin Portal
          </Link>
        </nav>

        <div className="nav-actions">
          {user && (
            <>
              <button
                onClick={toggleRole}
                className="user-badge"
                title="Click to toggle between Student and Admin perspective"
                style={{ cursor: 'pointer' }}
              >
                <span className="user-avatar">{user?.name?.charAt(0)}</span>
                <span>{user?.name}</span>
                <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                  ({user?.role === 'admin' ? 'Admin' : 'Student'})
                </span>
              </button>

              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}

          {location.pathname === '/' && !user ? (
            <Link to="/login">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
          ) : (
            <Link to="/problems/prob-1">
              <Button variant="primary" size="sm">
                Solve Problem
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
