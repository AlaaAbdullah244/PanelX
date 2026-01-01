import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  const storedProfile = localStorage.getItem("profileData");
  const profileData = storedProfile ? JSON.parse(storedProfile) : null;

  if (!profileData) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(profileData.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
