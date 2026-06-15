import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  user: any;
  requiredRole?: 'user' | 'admin';
  children: React.ReactElement;
}

export default function ProtectedRoute({ user, requiredRole, children }: ProtectedRouteProps) {
  // If no user is logged in, redirect to authentication screen
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // If specific role is required (e.g. 'admin') and user doesn't match, redirect to main hub
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
