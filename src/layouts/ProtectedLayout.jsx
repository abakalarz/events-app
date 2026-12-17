import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";
import { useContext } from "react";

export default function ProtectedLayout() {
  const { token } = useContext(AuthContext);

  return token ? <Outlet /> : <Navigate to="/signin" replace />;
}
