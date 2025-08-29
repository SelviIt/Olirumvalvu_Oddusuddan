import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";

type MenuOption = {
  label: string;
  action: () => void;
  icon?: JSX.Element;
};

type DropdownMenuProps = {
  options: MenuOption[];
};

const DropdownMenu: React.FC<DropdownMenuProps> = ({ options }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const getDropdownStyle = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    return rect
      ? {
          top: rect.bottom + window.scrollY,
          // left: rect.left + window.scrollX,
        }
      : {};
  };

  return (
    <div className="relative inline-block text-left">
      {/* Dropdown Button */}
      <button
        ref={buttonRef}
        onClick={toggleMenu}
        className="p-2 rounded-full hover:bg-gray-200 focus:outline-none"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v.01M12 12v.01M12 18v.01"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen &&
        createPortal(
          <div
            className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10"
            style={getDropdownStyle()}
            onBlur={() => setIsOpen(false)}
          >
            <ul className="py-1">
              {options.map((option, index) => (
                <li
                  key={index}
                  className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    option.action();
                    setIsOpen(false);
                  }}
                >
                  {option.icon && <span className="mr-3">{option.icon}</span>}
                  {option.label}
                </li>
              ))}
            </ul>
          </div>,
          document.body
        )}
    </div>
  );
};

export default DropdownMenu;
