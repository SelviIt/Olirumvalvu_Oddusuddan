import { createBrowserRouter } from "react-router";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Login from "../pages/auth/Login";
import AddDisabledPersonData from "../pages/disabled-persons/AddDisabledPersonData";
import DisabledPersons from "../pages/disabled-persons/DisabledPersons";
import AddDropdown from "../pages/dropdown/AddDropdown";
import Dropdowns from "../pages/dropdown/Dropdowns";
import NotFound from "../pages/error/NotFound";
import Home from "../pages/home/Home";
import AddUser from "../pages/users/AddUser";
import Users from "../pages/users/Users";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";
import EditDisabledPersonData from "../pages/disabled-persons/EditDisabledPersonData";
import EditUser from "../pages/users/EditUser";
import EditDropdown from "../pages/dropdown/EditDropdown";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "users", element: <Users /> },
      { path: "users/add", element: <AddUser /> },
      { path: "users/:userId", element: <EditUser /> },
      { path: "disabled-persons", element: <DisabledPersons /> },
      { path: "disabled-persons/add", element: <AddDisabledPersonData /> },
      { path: "disabled-persons/:codeNo", element: <EditDisabledPersonData /> },
      { path: "dropdowns", element: <Dropdowns /> },
      { path: "dropdowns/add", element: <AddDropdown /> },
      { path: "dropdowns/:dropdownId", element: <EditDropdown /> },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/",
    element: <PublicRoute />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      {
        path: "forgot-password", 
        element: <ForgotPassword />
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
