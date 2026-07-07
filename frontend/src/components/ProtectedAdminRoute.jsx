import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedAdminRoute({ children }) {
  const { user, loading } = useAuth();

  // On attend que la vérification du token soit finie
  if (loading) return null;

  if (!user) return <Navigate to="/connexion" replace />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;

  return children;
}

export default ProtectedAdminRoute;