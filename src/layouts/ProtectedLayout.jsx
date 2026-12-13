import { Navigate, Outlet } from 'react-router';

export default function ProtectedLayout() {
  // TODO: replace with auth state
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" replace />;
}
