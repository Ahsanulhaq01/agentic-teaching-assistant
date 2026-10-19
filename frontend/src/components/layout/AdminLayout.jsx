import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';

export const AdminLayout = () => {
  const location = useLocation();

  const isNavActive = path => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="admin-layout">
        <aside className="admin-sidebar" aria-label="Admin Navigation">
          <div
            style={{
              padding: '0 8px 12px',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Faculty & Admin
          </div>
          <Link
            to="/admin"
            className={`admin-nav-item ${isNavActive('/admin') && location.pathname === '/admin' ? 'active' : ''}`}
          >
            Dashboard Overview
          </Link>
          <Link
            to="/admin/topics"
            className={`admin-nav-item ${isNavActive('/admin/topics') ? 'active' : ''}`}
          >
            Manage Topics
          </Link>
          <Link
            to="/admin/problems"
            className={`admin-nav-item ${isNavActive('/admin/problems') ? 'active' : ''}`}
          >
            Manage Problems
          </Link>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '20px',
              borderTop: '1px solid #E2E8F0',
            }}
          >
            <Link to="/dashboard" className="admin-nav-item">
              ← Return to Student View
            </Link>
          </div>
        </aside>

        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
