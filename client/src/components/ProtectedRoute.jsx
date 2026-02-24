import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // If no token, redirect to home/login
  if (!token) {
    return <Navigate to="/" />;
  }

  // If role is provided, check if user matches
  if (role) {
    if (Array.isArray(role)) {
      if (!role.includes(userRole)) return <Navigate to="/" />;
    } else {
      if (userRole !== role) return <Navigate to="/" />;
    }
  }

  return children;
};

export default ProtectedRoute;
