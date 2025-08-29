import { Router } from "express";
import { authController } from "../controllers/authController";

const router = Router();

router.post("/data-form", authController.register);
router.get("/data-form", authController.login)
router.put("/data-form", authController.login);

export default router;
