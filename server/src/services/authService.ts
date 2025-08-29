import { User } from "@prisma/client";
import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";

export const authService = {
  createUser: async (
    userId: string,
    userName: string,
    password: string,
    roleName: string
  ): Promise<User> => {
    const hashedPassword = await bcrypt.hash(password, 10);

    const checkUser = await prisma.user.findUnique({
      where: {
        userId,
      },
    });

    if (checkUser) {
      throw new Error("User already exists");
    }

    const user = await prisma.user.create({
      data: {
        userId,
        userName,
        password: hashedPassword,
        roleName,
        isActive: true,
      },
    });
    return user;
  },

  loginUser: async (userId: string, password: string): Promise<User> => {
    const user = await prisma.user.findUnique({
      where: {
        userId,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      throw new Error("Invalid password");
    }

    return user;
  },
};
