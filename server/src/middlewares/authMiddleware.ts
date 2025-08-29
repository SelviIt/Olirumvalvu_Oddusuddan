import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma";

interface AuthenticateRequest extends Request {
  user?: {
    userId: string;
    roleName: string;
  };
}

export const autenticate = async (
  req: AuthenticateRequest,
  res: Response,
  next: NextFunction
): Promise<any> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
      roleName: string;
    };
    const user = await prisma.user.findUnique({
      where: {
        userId: decoded.userId,
      },
    });
    if (!user) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
    req.user = { userId: user?.userId, roleName: user?.roleName };
    next();
  } catch (error: any) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const authorize = (roles: string[]) => {
  return (
    req: AuthenticateRequest,
    res: Response,
    next: NextFunction
  ): any => {
    if (!req.user || !roles.includes(req.user.roleName)) {
      return res
        .status(401)
        .json({ message: "Forbidden: Inssuficient permissions" });
    }
    next();
  };
};