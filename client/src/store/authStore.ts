import { jwtDecode, JwtPayload } from "jwt-decode";
import toast from "react-hot-toast";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isLoggedIn: boolean;
  loggedInTime: number | null;
  expiredTime: number | null;
  accessToken: string | null;
  session: CustomJwtPayload | null;
  login: (token: string) => void;
  logout: () => void;
  checkTokenExpiry: () => void;
}

interface CustomJwtPayload extends JwtPayload {
  userId: number;
  roleName: string;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      session: null,
      accessToken: null,
      loggedInTime: null,
      expiredTime: null,
      login: (token) => {
        const decodedToken = jwtDecode<CustomJwtPayload>(token);
        const loggedInTime = Date.now();
        const expiredTime = decodedToken.exp
        ? decodedToken.exp * 1000
        : null;
        set({
          isLoggedIn: !!token,
          accessToken: token,
          loggedInTime,
          expiredTime,
          session: {
            userId: decodedToken.userId,
            roleName: decodedToken.roleName,
          },
        });
      },
      logout: () =>
        set({
          isLoggedIn: false,
          session: null,
          accessToken: null,
          loggedInTime: null,
          expiredTime: null,
        }),
      checkTokenExpiry: () => {
        const { accessToken, logout } = get();

        if (accessToken) {
          const decodedToken = jwtDecode<JwtPayload>(accessToken);
          const expirationTime = decodedToken.exp
            ? decodedToken.exp * 1000
            : null;

          if (expirationTime && new Date().getTime() >= expirationTime) {
            toast.error("Your session was expired, Please login again!");
            logout();
          }
        }
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
