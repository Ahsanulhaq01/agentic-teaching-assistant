import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { GoogleLogin } from '@react-oauth/google';
import { setAccessToken } from '../api/axiosInstances';
import axiosInstance from '../api/axiosInstances';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill out all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    try {
      const response = await axiosInstance.post('/auth/register', {
        name: fullName,
        email,
        password,
      });

      // Extract user and access token from backend response
      const { user, accessToken } = response.data.data;

      // Store access token in Axios
      setAccessToken(accessToken);

      // Update authenticated user
      setUser(user);

      toast.success(response.data.message);

      // Navigate after successful registration
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration Error:', error);

      toast.error(
        error.response?.data?.message ||
          'Registration failed. Please try again.'
      );
    }
  };

  const handleGoogleSuccess = async credentialResponse => {
    try {
      if (!credentialResponse.credential) {
        throw new Error('Google did not provide an ID token.');
      }

      const response = await axiosInstance.post('/auth/google', {
        credential: credentialResponse.credential,
      });

      const { user, accessToken } = response.data.data;

      // Save access token for protected API requests
      setAccessToken(accessToken);

      // Update application user
      setUser(user);

      toast.success(response.data.message);

      navigate('/dashboard');
    } catch (error) {
      console.error('Google Authentication Error:', error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Google authentication failed.'
      );
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Your Account</h1>
          <p>Start learning Computer Science with AI guidance.</p>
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
          <div style={{ marginBottom: '20px' }}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                toast.error('Google Sign-In failed. Please try again.');
              }}
              theme="outline"
              size="large"
              text="continue_with"
              shape="rectangular"
              width="100%"
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            <div style={{ flex: 1, height: '1px', background: '#ddd' }} />
            <span style={{ color: '#777', fontSize: '13px' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: '#ddd' }} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fullName">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              className="form-input"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="Alex Chen"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="regEmail">
              Email Address
            </label>
            <input
              id="regEmail"
              type="email"
              className="form-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="alex.chen@student.edu"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="regPassword">
              Password
            </label>
            <input
              id="regPassword"
              type="password"
              className="form-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              className="form-input"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            style={{ width: '100%', marginTop: '12px' }}
          >
            Create Account
          </Button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};
