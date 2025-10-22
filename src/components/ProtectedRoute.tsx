// src/components/ProtectedRoute.tsx

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext'; // Import your custom hook

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Component to wrap routes that require an authenticated user.
 * If the user is not authenticated, they are redirected to the login page.
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  // If the user object is null, redirect them to the login page.
  if (!user) {
    // Pass the current location in state so the user can be redirected back
    // to the page they wanted after a successful login.
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // If the user is logged in, render the protected component(s).
  return <>{children}</>;
};

export default ProtectedRoute;