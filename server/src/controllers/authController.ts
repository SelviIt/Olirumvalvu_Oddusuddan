import { Request, Response } from "express";
import { authService } from "../services/authService";
import { generateToken } from "../utils/generateToken";

export const authController = {
  register: async (req: Request, res: Response) => {
    try {
      const { userId, userName, password, roleName } = req.body;

      const user = await authService.createUser(
        userId,
        userName,
        password,
        roleName
      );
      const token = generateToken(user.userId, user.roleName);

      if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
      }

      res.status(201).json({ user, token });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { userId, password } = req.body;

      if (!userId || !password) {
        res.status(400).json({ message: "User ID and password are required" });
        return;
      }

      const user = await authService.loginUser(userId, password);
      const token = generateToken(user.userId, user.roleName);

      res.json({ message: "Login successful", token });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },
};
