import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import auth from "./auth-helper.js";

export default function AdminRoute({ children }) {
  const location = useLocation();
  const session = auth.isAuthenticated();
  if (!session) return <Navigate to="/signin" state={{ from: location }} replace />;
  if (session.user?.role !== "admin") return <Navigate to="/" replace />;
  return children;
}
