import { useState } from "react";
import { FaRegCaretSquareLeft } from "react-icons/fa";
import { FaRegSquareCaretRight } from "react-icons/fa6";
import { useLocation } from "react-router";
import { getMenuList } from "../utils";
import { MenuList } from "./MenuList";

const Sidebar = () => {
  const [isMiniSidebar, setIsMiniSidebar] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsMiniSidebar(!isMiniSidebar);
  };


  const currentMenu = getMenuList(["SuperAdmin"]) || [];

  return (
    <aside
      className={`transition-all duration-500 ease-in-out transform ${
        isMiniSidebar ? "w-20" : "w-64"
      } bg-primary-dark text-white h-screen`}
    >
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2
            className={`text-xl font-bold transform transition-opacity duration-300 ${
              isMiniSidebar ? "opacity-0 hidden" : "opacity-100"
            }`}
          >
            {/* Olirum Vaalvu Organization */}
          </h2>
          <button onClick={toggleSidebar} className="p-2 ml-1">
            {isMiniSidebar ? (
              <FaRegSquareCaretRight className="w-6 h-6" />
            ) : (
              <FaRegCaretSquareLeft className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Sidebar Menu */}
        <MenuList
          menuItems={currentMenu}
          isMiniSidebar={isMiniSidebar}
          location={location}
        />
      </div>
    </aside>
  );
};

export default Sidebar;