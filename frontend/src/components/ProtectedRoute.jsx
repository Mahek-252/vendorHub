import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) return <Navigate to="/" />; // Not logged in
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" />; // Wrong role
  return children;
};

export default ProtectedRoute;