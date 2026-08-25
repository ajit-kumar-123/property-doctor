import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ adminOnly = false }) {
  const savedUser = localStorage.getItem(
    "propertyDoctorUser"
  );

  if (!savedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(savedUser);
  } catch {
    localStorage.removeItem(
      "propertyDoctorUser"
    );

    localStorage.removeItem(
      "propertyDoctorToken"
    );

    return <Navigate to="/login" replace />;
  }

  // Admin page ke liye admin role required
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;