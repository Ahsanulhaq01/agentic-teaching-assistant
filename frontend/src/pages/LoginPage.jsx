import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { toast } from 'react-toastify';
import axiosInstance from '../api/axiosInstances';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [email, setEmail] = useState('alex.chen@student.edu');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    // Update user state
    setUser({
      name: email
        .split('@')[0]
        .replace('.', ' ')
        .replace(/\b\w/g, c => c.toUpperCase()),
      email,
      role: 'student',
      joinedDate: 'October 2026',
    });
    navigate('/dashboard');

    try {
      const response = await axiosInstance.post(`/auth/login`, {
        email,
        password,
      });

      toast.success(response.data.message);
    } catch (error) {
      toast.error(error?.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Sign in to Agentic TA</h1>
          <p>
            Access your personalized lessons, coding exercises, and AI tutor.
          </p>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#DC2626',
              padding: '10px 14px',
              borderRadius: '8px',
              marginBottom: '16px',
              fontSize: '0.85rem',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="alex.chen@university.edu"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            style={{ width: '100%', marginTop: '12px' }}
          >
            Sign In
          </Button>
        </form>

        <div className="auth-footer">
          Don&apos;t have an account yet?{' '}
          <Link to="/register">Create an account</Link>
        </div>
      </div>
    </div>
  );
};
