import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';

export const Navbar = () => {
  const location = useLocation();
  const { user, toggleRole } = useApp();

  const isActive = path => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Zone 1: Brand Wordmark */}
        <Link to="/" className="brand-logo" aria-label="Agentic TA Home">
          <span className="brand-icon" aria-hidden="true">
            TA
          </span>
          <span>Agentic TA(DSA , Programming)</span>
        </Link>

        {/* Zone 2: Navigation Links */}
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

        {/* Zone 3: Actions & User Info */}
        <div className="nav-actions">
          <button
            onClick={toggleRole}
            className="user-badge"
            title="Click to toggle between Student and Admin perspective"
            style={{ cursor: 'pointer' }}
          >
            <span className="user-avatar">{user.name.charAt(0)}</span>
            <span>{user.name}</span>
            <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
              ({user.role === 'admin' ? 'Admin' : 'Student'})
            </span>
          </button>

          {location.pathname === '/' ? (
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
