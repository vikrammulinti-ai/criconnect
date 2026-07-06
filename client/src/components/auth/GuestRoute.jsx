import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function GuestRoute({ children }) {
  const { user } = useSelector((s) => s.auth);
  const location = useLocation();

  if (user?.token) {
    const redirect = location.state?.from?.pathname || '/dashboard';
    return <Navigate to={redirect} replace />;
  }

  return children;
}
