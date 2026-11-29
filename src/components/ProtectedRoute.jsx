
import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { HabitContext } from "../context/HabitContextValue";

function ProtectedRoute() {
  const { user } = useContext(HabitContext);

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
