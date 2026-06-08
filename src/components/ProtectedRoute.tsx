import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useElection } from '../context/ElectionContext';

interface ProtectedRouteProps {
  children: React.ReactElement;
  requireRole: 'Officer' | 'Admin';
}

export default function ProtectedRoute({ children, requireRole }: ProtectedRouteProps) {
  const { currentOfficer: officer } = useElection();
  const location = useLocation();

  if (!officer) {
    // If not authenticated, send to respective login portal
    if (requireRole === 'Admin') {
      return <Navigate to="/admin-login" state={{ from: location }} replace />;
    }
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Role hierarchy alignment: Admin can access Officer routes, but Officer CANNOT access Admin routes.
  if (requireRole === 'Admin' && officer.role !== 'Admin') {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}
