import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ element, requiredRole = null }) => {
  // Check if user is authenticated
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (!token) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  // Check if user has required role (for admin routes)
  if (requiredRole && user.role !== requiredRole) {
    // Redirect to home if user doesn't have required role
    return <Navigate to="/" replace />;
  }

  // If authenticated and has required role, render the element
  return element;
};

export default ProtectedRoute;
