import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";

interface GetUserParams {
  page?: number;
  limit?: number;
  search?: string;
  userId?: string;
  roleName?: string;
}

export const userService = {
  getAllUsers: async (params?: GetUserParams) => {
    const { page = 1, limit = 10, search, roleName, userId } = params || {};
    const skip = (page - 1) * limit;
    const take = limit;

    const where: any = {
      isActive: true,
      AND: [
        search
          ? {
              OR: [
                { userName: { contains: search, mode: "insensitive" } },
                { userId: { contains: search, mode: "insensitive" } },
              ],
            }
          : undefined,
        userId ? { userId } : undefined,
        roleName ? { roleName } : undefined,
      ].filter(Boolean),
    };

    const users = await prisma.user.findMany({
      where,
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    const total = await prisma.user.count({ where });

    return { data: users, total };
  },

  getUserById: async (id: number) => {
    const user = await prisma.user.findUnique({
      where: { id,  isActive: true },
      select: {
        id: true,
        userId: true,
        userName: true,
        roleName: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) throw new Error("User not found");
    return user;
  },

  createUser: async (
    userId: string,
    userName: string,
    password: string,
    roleName: string
  ) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    return await prisma.user.create({
      data: {
        userId,
        userName,
        password: hashedPassword,
        roleName,
        isActive: true,
      },
    });
  },

  updateUser: async (
    id: number,
    userName?: string,
    password?: string,
    roleName?: string
  ) => {
    const data: any = {};

    if (userName) {
      data.userName = userName;
    }

    if (password) {
      data.password = await bcrypt.hash(password, 10);
    }

    if (roleName) {
      data.roleName = roleName;
    }

    return await prisma.user.update({
      where: { id },
      data,
    });
  },

  deleteUser: async (id: number) => {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }
    await prisma.user.update({
      where: { id },
      data: {
        isActive: false,
      },
    });
    // return updatedUser;
  },
};
