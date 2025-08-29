import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../store/authStore";

export const PublicRoute = () => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  if (isLoggedIn) {
    return <Navigate to="/home" replace />;
  }
  
  return (
    <div>
      <Outlet />
    </div>
  );
};