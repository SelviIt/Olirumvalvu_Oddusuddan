import { prisma } from "../config/prisma";

interface GetDropdownParams {
  page?: number;
  limit?: number;
  search?: string;
  filterType?: string;
  itemType?: string;
}

export const dropdownService = {
  getAllDropdowns: async (params?: GetDropdownParams) => {
    const { page = 1, limit = 10, search, filterType, itemType } = params || {};

    const skip = (page - 1) * limit;
    const take = limit;

    const where: any = {
      isActive: true,
      AND: [
        search
          ? {
              OR: [
                { itemName: { contains: search, mode: "insensitive" } },
                { itemType: { contains: search, mode: "insensitive" } },
              ],
            }
          : undefined,
        itemType ? { itemType } : undefined,
        filterType ? { filterType } : undefined,
      ].filter(Boolean),
    };

    const dropdowns = await prisma.dropdown.findMany({
      where,
      take,
      skip,
    });
    const total = await prisma.dropdown.count({
      where,
    });
    return { data: dropdowns, total };
  },

  getDropdownById: async (id: number) => {
    const dropdown = await prisma.dropdown.findUnique({
      where: { id,  isActive: true },
      select: {
        id: true,
        itemName: true,
        itemType: true,
        filterType: true,
        isActive: true,
        createdAt: true,
      },
    });
    if (!dropdown) {
      throw new Error("Dropdown not found");
    }
    return dropdown;
  },

  createDropdown: async (
    itemName: string,
    itemType: string,
    filterType: string
  ) => {
    return await prisma.dropdown.create({
      data: {
        itemName,
        itemType,
        filterType,
        isActive: true,
      },
    });
  },

  updateDropdown: async (
    id: number,
    itemName?: string,
    itemType?: string,
    filterType?: string,
  ) => {
    const data: any = {};

    if (itemName) {
      data.itemName = itemName;
    }

    if (itemType) {
      data.itemType = itemType;
    }

    if (filterType) {
      data.filterType = filterType;
    }

    return await prisma.dropdown.update({
      where: { id },
      data,
    });
  },

  deleteDropdown: async (id: number) => {
    const dropdown = await prisma.dropdown.findUnique({
      where: {
        id,
      },
    });

    if (!dropdown) {
      throw new Error("Dropdown not found");
    }
    await prisma.dropdown.update({
      where: { id },
      data: {
        isActive: false,
      },
    });
    // return updatedDropdown;
  },
};
