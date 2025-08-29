import { useLocation } from "react-router";
import { getMenuList } from "../utils";
import { MenuList } from "./MenuList";

const SidebarDrawer: React.FC<{
  isOpen: boolean;
  onOpenChange: () => void;
}> = ({ isOpen, onOpenChange }) => {
  const location = useLocation();

  const currentMenu = getMenuList(["SuperAdmin"]) || [];

  return (
    <>
      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 left-0 z-50 h-full bg-primary-background shadow-lg transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: "16rem" }} // Equivalent to Tailwind `w-64`
      >
        {/* Drawer Header */}
        <div className="p-4 border-b">
          <h2 className="text-sm font-bold text-center mr-4 text-primary">ஒளிரும் வாழ்வு அமைப்பு ஒட்டுசுட்டான்</h2>
          <button
            onClick={onOpenChange}
            className="absolute top-4 right-2 p-2 text-gray-600 hover:text-primary"
          >
            ✕
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-4 overflow-y-auto">
          <MenuList
            menuItems={currentMenu}
            isMiniSidebar={false}
            location={location}
            onClose={onOpenChange}
          />
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onOpenChange}
        ></div>
      )}
    </>
  );
};

export default SidebarDrawer;
