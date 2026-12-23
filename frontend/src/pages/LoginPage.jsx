import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { toast } from 'react-toastify';
import { setAccessToken } from '../api/axiosInstances';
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

    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password,
      });

      // Extract data from backend response
      const { accessToken, user } = response.data.data;

      // Save access token in Axios
      setAccessToken(accessToken);

      // Update authenticated user
      setUser(user);

      toast.success(response.data.message);

      // Navigate only after successful login
      navigate('/dashboard');
    } catch (error) {
      console.error('Login Error:', error);

      toast.error(
        error.response?.data?.message || 'Login failed. Please try again.'
      );
    }
  };
  const handleGoogleSuccess = async credentialResponse => {
    try {
      const response = await axiosInstance.post('/auth/google', {
        credential: credentialResponse.credential,
      });

      const { user, accessToken } = response.data.data;

      setAccessToken(accessToken);
      setUser(user);

      toast.success('Google login successful!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Google Login Error:', error);

      toast.error(error.response?.data?.message || 'Google login failed.');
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
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => toast.error('Google login failed.')}
            theme="outline"
            size="large"
            text="continue_with"
            shape="rectangular"
            width="100%"
          />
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
