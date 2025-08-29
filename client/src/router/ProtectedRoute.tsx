import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../store/authStore";
import { useDeviceType } from "../hooks/useDeviceType";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useEffect } from "react";
import toast from "react-hot-toast";

export const ProtectedRoute = () => {
  const { isDesktop } = useDeviceType();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const loggedInTime = useAuthStore((state) => state.loggedInTime);
  const logout = useAuthStore((state) => state.logout);
  const checkTokenExpiry = useAuthStore((state) => state.checkTokenExpiry);

  const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 MINS
  const WARNING_TIME = 10 * 30 * 1000; // 10 MINS

  useEffect(() => {
    let inactivityTimer: ReturnType<typeof setTimeout>;
    let warningTimer: ReturnType<typeof setTimeout> | null = null;

    const resetInactivityTimer = () => {
      if (!isLoggedIn) return;

      clearTimeout(inactivityTimer);
      if (warningTimer) {
        clearTimeout(warningTimer);
      }

      const warningDelay = INACTIVITY_LIMIT - WARNING_TIME;
      warningTimer = setTimeout(() => {
        toast.error("You will be logged out in 30 minutes due to inactivity.");
      }, warningDelay);

      inactivityTimer = setTimeout(() => {
        logout();
        toast.error("Yout have been logged out due to inactivity.");
      }, INACTIVITY_LIMIT);
    };

    const handleActivity = () => resetInactivityTimer();

    window.addEventListener("mouseover", handleActivity);
    window.addEventListener("keydown", handleActivity);

    resetInactivityTimer();
    return () => {
      clearTimeout(inactivityTimer);
      if (warningTimer) {
        clearTimeout(warningTimer);
      }
      window.removeEventListener("mouseover", handleActivity);
      window.removeEventListener("keydown", handleActivity);
    };
  }, [INACTIVITY_LIMIT, WARNING_TIME, isLoggedIn, logout]);

  useEffect(() => {
    checkTokenExpiry();
  }, [checkTokenExpiry]);

  useEffect(() => {
    if (isLoggedIn && loggedInTime) {
      const timeSinceLogin = Date.now();
      console.log(
        `Logged in for ${Math.floor(timeSinceLogin / 1000)} seconds.`
      );
    }
  }, [isLoggedIn, loggedInTime]);

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex bg-primary-background">
      {isDesktop && <Sidebar />}
      <div className="flex-grow overflow-x-auto max-w-full">
        <Header />
        <main className="py-1 sm:p-4 max-h-[87vh] overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
