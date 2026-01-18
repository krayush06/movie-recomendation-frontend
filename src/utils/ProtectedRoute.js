import { useAuth } from "../hooks/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // This shouldn't be needed since AppRoutes already handles loading,
  // but keeping it as a safety check
  if (loading) {
    return <div>Loading...</div>;
  }

  // If not loading and no user, redirect to login
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // If user exists, render the protected component
  return children;
};

export default ProtectedRoute;