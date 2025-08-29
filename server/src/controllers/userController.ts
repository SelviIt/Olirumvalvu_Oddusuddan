import { Request, Response } from "express";
import { userService } from "../services/userService";

export const userController = {
  getAllUsers: async (req: Request, res: Response) => {
    try {
      const { page, limit, search, roleName, userId } = req.query;
      const users = await userService.getAllUsers({
        page: page ? Number(page) : 1,
        limit: limit ? Number(limit) : 10,
        roleName: roleName as string,
        search: search as string,
        userId: userId as string,
      });
      res.json(users);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  getUserById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(Number(id));
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  createUser: async (req: Request, res: Response) => {
    try {
      const { userId, userName, password, roleName } = req.body;
      const user = await userService.createUser(
        userId,
        userName,
        password,
        roleName
      );
      res.status(201).json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  updateUser: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { userName, password, roleName } = req.body;
      const user = await userService.updateUser(
        Number(id),
        userName,
        password,
        roleName,
      );
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  deleteUser: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({ message: "User ID is required" });
        return;
      }
      await userService.deleteUser(Number(id));
      res.status(200).json({ message: "User deleted successfully" });
    } catch (error: any) {
    console.log('error :', error);
      res.status(500).json({ message: "Error while deleting user" });
    }
  },
};
