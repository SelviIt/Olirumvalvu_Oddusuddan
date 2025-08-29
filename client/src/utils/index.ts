/* eslint-disable @typescript-eslint/no-explicit-any */
import { format } from "date-fns";
import { MenuItem, menus } from "../components/menuItems";

export const getMenuList = (roles: string[]): MenuItem[] => {
  return roles
    .map((role) => menus[role])
    .filter((menu) => menu)
    .flat();
};

export const formatDate = (
  dateString: string,
  formatString: string = "dd LLL yyyy, hh:mm:ss a"
): string => {
  if (!dateString) {
    return "";
  }
  const date = new Date(dateString);

  // Use date-fns's format function to format the date
  return format(date, formatString);
};

export const formatDateInput = (
  dateString: string,
  formatString: string = "yyyy-LL-dd"
): string => {
  if (!dateString) {
    return "";
  }
  const date = new Date(dateString);

  // Use date-fns's format function to format the date
  return format(date, formatString);
};

export const hasValue = <T>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined && value !== "";

export const hasObject = (obj: any): obj is Record<string, any> => {
  return typeof obj === "object" && obj !== null && Object.keys(obj).length > 0;
};

export const decodeBase64 = (base64: string, fileType: string | null) => {
  return `data:${
    fileType ? `image/${fileType}` : "image/png"
  };base64,${base64}`;
};

export const hasFieldFilled = (
  obj: Record<string, any> | null | undefined
): boolean => {
  if (!obj || typeof obj !== "object") return false;

  return Object.values(obj).some((value) => {
    if (value === null || value === undefined) return false;
    if (typeof value === "string" && value.trim() === "") return false;
    if (Object.prototype.toString.call(value) === "[object Date]") {
      return !isNaN(value.getTime());
    }
    if (typeof value === "number" && value === 0) return false;
    if (Array.isArray(value) && value.length === 0) return false;
    if (typeof value === "object" && !hasFieldFilled(value)) return false;
    return true;
  });
};
