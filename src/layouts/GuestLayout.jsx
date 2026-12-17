import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";
import { useContext } from "react";

export default function GuestLayout() {
  const { token } = useContext(AuthContext);

  return token ? <Navigate to="/" replace /> : <Outlet />;
}
