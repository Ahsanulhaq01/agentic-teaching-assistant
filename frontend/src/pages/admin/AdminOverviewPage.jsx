import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';

export const AdminOverviewPage = () => {
  const { topics, problems } = useApp();

  const totalLessons = topics.reduce((acc, t) => acc + t.lessons?.length, 0);

  return (
    <div>
      <div
        className="page-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <h1 className="page-title">Faculty & Admin Overview</h1>
          <p className="page-subtitle">
            Manage course curriculum, monitor problem sets, and review teaching
            assistant performance.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/admin/topics">
            <Button variant="secondary" size="sm">
              Manage Topics
            </Button>
          </Link>
          <Link to="/admin/problems">
            <Button variant="primary" size="sm">
              Manage Problems
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div>
            <div className="metric-label">Total Topics</div>
            <div className="metric-value">{topics.length}</div>
            <div className="metric-sub">
              {totalLessons} total structured lessons
            </div>
          </div>
          <div className="metric-icon-box" aria-hidden="true">
            📚
          </div>
        </div>

        <div className="metric-card">
          <div>
            <div className="metric-label">Total Coding Problems</div>
            <div className="metric-value">{problems.length}</div>
            <div className="metric-sub">Multi-language starter templates</div>
          </div>
          <div className="metric-icon-box" aria-hidden="true">
            💻
          </div>
        </div>

        <div className="metric-card">
          <div>
            <div className="metric-label">Enrolled Students</div>
            <div className="metric-value">1,420</div>
            <div className="metric-sub">Active this semester</div>
          </div>
          <div className="metric-icon-box" aria-hidden="true">
            🎓
          </div>
        </div>
      </div>

      {/* Recent Curriculum Activity */}
      <div className="card" style={{ marginTop: '24px' }}>
        <div className="card-header">
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A' }}>
            Curriculum Status Summary
          </h3>
          <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
            System Health: Optimal
          </span>
        </div>

        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Active Modules</th>
                <th>Total Lessons</th>
                <th>Avg Student Completion</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Programming Fundamentals</strong>
                </td>
                <td>
                  {topics.filter(t => t.category === 'Programming').length}{' '}
                  Topics
                </td>
                <td>
                  {topics
                    .filter(t => t.category === 'Programming')
                    .reduce((acc, t) => acc + t.lessons?.length, 0)}{' '}
                  Lessons
                </td>
                <td>68%</td>
                <td style={{ textAlign: 'right' }}>
                  <Link to="/admin/topics">
                    <Button variant="ghost" size="sm">
                      Configure
                    </Button>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Data Structures & Algorithms</strong>
                </td>
                <td>
                  {topics.filter(t => t.category === 'DSA').length} Topics
                </td>
                <td>
                  {topics
                    .filter(t => t.category === 'DSA')
                    .reduce((acc, t) => acc + t.lessons.length, 0)}{' '}
                  Lessons
                </td>
                <td>42%</td>
                <td style={{ textAlign: 'right' }}>
                  <Link to="/admin/topics">
                    <Button variant="ghost" size="sm">
                      Configure
                    </Button>
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
