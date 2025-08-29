import express from "express";
import { userController } from "../controllers/userController";
import { autenticate, authorize } from "../middlewares/authMiddleware";

const router = express.Router();

router.get("/", autenticate, userController.getAllUsers);
router.get("/:id", autenticate, userController.getUserById);
router.post(
  "/",
  autenticate,
  authorize(["SuperAdmin"]),
  userController.createUser
);
router.put(
  "/:id",
  autenticate,
  authorize(["SuperAdmin"]),
  userController.updateUser
);
router.put(
  "/delete/:id",
  autenticate,
  authorize(["SuperAdmin"]),
  userController.deleteUser
);

export default router;
