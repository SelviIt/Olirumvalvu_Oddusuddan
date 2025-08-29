import {
    FaHome,
    FaUsers
} from "react-icons/fa";
import { IoHomeSharp } from "react-icons/io5";
import { MdFormatListBulletedAdd } from "react-icons/md";
import { TbDisabled } from "react-icons/tb";
  
  export interface MenuItem {
    name: string;
    icon: JSX.Element;
    link: string;
  }
  
  export const menus: Record<string, MenuItem[]> = {
    SuperAdmin: [
      { name: "Home", icon: <IoHomeSharp className="w-6 h-6" />, link: "/" },
      { name: "Data Entries", icon: <TbDisabled className="w-6 h-6" />, link: "/disabled-persons" },
      { name: "Users", icon: <FaUsers className="w-6 h-6" />, link: "/users" },
      { name: "Drop Downs", icon: <MdFormatListBulletedAdd  className="w-6 h-6" />, link: "/dropdowns" },
    ],
    Admin: [
      { name: "Home", icon: <FaHome className="w-6 h-6" />, link: "/home" },
      { name: "Data Entries", icon: <TbDisabled className="w-6 h-6" />, link: "/disabled-persons" },
      { name: "Users", icon: <FaUsers className="w-6 h-6" />, link: "/users" },
    ],
    Operator: [
        { name: "Home", icon: <FaHome className="w-6 h-6" />, link: "/home" },
        { name: "Data Entries", icon: <TbDisabled className="w-6 h-6" />, link: "/disabled-persons" },
      ],
  };