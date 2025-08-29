import express from "express";
import { dropdownController } from "../controllers/dropdownController";
import { autenticate, authorize } from "../middlewares/authMiddleware";

const router = express.Router();

router.get("/",autenticate, dropdownController.getAllDropdowns);

router.post(
  "/",
  autenticate,
  authorize(["SuperAdmin"]),
  dropdownController.createDropdown
);

router.get("/:id", autenticate, dropdownController.getDropdownById);

router.put(
  "/:id",
  autenticate,
  authorize(["SuperAdmin"]),
  dropdownController.updateDropdown
);

router.put(
  "/delete/:id",
  autenticate,
  authorize(["SuperAdmin"]),
  dropdownController.deleteDropdown
);

export default router;
