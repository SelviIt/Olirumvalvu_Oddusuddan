import { useState } from "react";
import toast from "react-hot-toast";
import { MdOutlineMenu } from "react-icons/md";
import { useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";
import SidebarDrawer from "./SidebarDrawer";
import Logo from "../assets/logo.jpg";

export default function Header() {
  const logout = useAuthStore((state) => state.logout);
  const userId = useAuthStore((state) => state.session?.userId);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navigate = useNavigate();

  const onOpenChange = () => {
    setIsOpen(!isOpen);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleLogout = async () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-full bg-white border-b shadow-sm">
        <div className="flex items-center justify-between mx-auto px-4 py-2">
          {/* Sidebar Trigger */}
          <div className="lg:hidden flex items-center">
            <button className="p-2" onClick={handleOpen}>
              <MdOutlineMenu className="w-6 h-6 text-primary-dark" />
            </button>
            <img src={Logo} alt="Logo" className="h-10 w-10 ml-3" />
            <h1 className="text-xs font-bold text-center text-primary-dark">
              ஒளிரும் வாழ்வு அமைப்பு ஒட்டுசுட்டான்
            </h1>
          </div>

          {/* Brand (Left side) */}
          <div className="hidden lg:flex items-center">
            {/* Logo */}
            <img src={Logo} alt="Logo" className="h-10 w-10 mr-3" />
            {/* Title */}
            <h1 className="text-xl font-bold text-primary-dark">
              ஒளிரும் வாழ்வு அமைப்பு ஒட்டுசுட்டான்
            </h1>
          </div>

          {/* Profile Dropdown (Right side) */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="flex items-center justify-center gap-2 focus:outline-none w-14 h-14 rounded-full border shadow-sm bg-gray-100 hover:bg-primary-light"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
            </button>
            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md text-sm z-10">
                <div className="px-4 py-2 flex items-center gap-1">
                  <p className="font-semibold text-gray-700">Signed in as</p>
                  <p className="font-bold text-primary">{userId}</p>
                </div>
                <hr />
                <button
                  className="block w-full px-4 py-2 text-left text-red-600 font-semibold hover:bg-gray-100"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Sidebar Drawer */}
      <SidebarDrawer isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
}
