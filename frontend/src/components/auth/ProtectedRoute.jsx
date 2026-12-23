import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const ProtectedRoute = () => {
  const { user, authLoading } = useApp();

  // Wait until session restoration is complete.
  if (authLoading) {
    return <div>Checking authentication...</div>;
  }

  // Redirect unauthenticated users.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users to access protected pages.
  return <Outlet />;
};

export default ProtectedRoute;
