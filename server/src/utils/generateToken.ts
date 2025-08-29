import jwt from "jsonwebtoken";

export const generateToken = (userId: string, roleName: string) => {
  return jwt.sign({ userId, roleName }, process.env.JWT_SECRET!, {
    expiresIn: "3h",
  });
};
