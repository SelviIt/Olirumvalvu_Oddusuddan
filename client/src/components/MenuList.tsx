import { Link, useLocation } from "react-router";
import { useDeviceType } from "../hooks/useDeviceType";

interface MenuItem {
  name: string;
  icon: JSX.Element;
  link: string;
}

interface MenuListProps {
  menuItems: MenuItem[];
  isMiniSidebar: boolean;
  location: ReturnType<typeof useLocation>;
  onClose?: () => void;
}

export const MenuList = ({
  menuItems,
  isMiniSidebar,
  location,
  onClose,
}: MenuListProps) => {
  const isSelected = (link: string) => location.pathname === link;

  const { isMobile, isTablet } = useDeviceType();

  return (
    <ul className="space-y-2 flex-1 p-4">
      {menuItems.map((item) => (
        <li
          key={item.name}
          className={`flex items-center space-x-4 p-2 rounded-md transition-colors duration-300 ${
            isSelected(item.link)
              ? "bg-primary text-white"
              : "text-gray-300 hover:bg-primary hover:text-white"
          }`}
        >
            <Link
              to={item.link}
              onClick={() => {
                if (isMobile || isTablet) {
                  onClose?.();
                }
              }}
              className={`flex items-center ${
                isMiniSidebar ? "justify-center" : ""
              } w-full space-x-4`}
            >
              <div
                className={`text-lg ${
                  isSelected(item.link)
                    ? "text-white"
                    : isMobile || isTablet
                    ? "text-gray-700"
                    : ""
                }`}
              >
                {item.icon}
              </div>
              <span
                className={`whitespace-nowrap transition-transform duration-300 ${
                  isMiniSidebar
                    ? "opacity-0 scale-95 hidden"
                    : "opacity-100 scale-100"
                } ${
                  isSelected(item.link)
                    ? "text-white"
                    : isMobile || isTablet
                    ? "text-gray-700"
                    : ""
                }`}
              >
                {item.name}
              </span>
            </Link>
        </li>
      ))}
    </ul>
  );
};