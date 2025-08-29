import { Router } from "express";
import { disabledPersonController } from "../controllers/disabledPersonController";
import { autenticate } from "../middlewares/authMiddleware";

const router = Router();

router.post("/",  disabledPersonController.createDisabledPerson);
// router.post("/", autenticate, disabledPersonController.createDisabledPerson);
router.get(
  "/",
  // autenticate,
  disabledPersonController.getAllDisabledPersonsByGeneralInformationId
);
// router.get("/:id", autenticate, disabledPersonController.getDisabledPersonById);
router.get("/:id", disabledPersonController.getDisabledPersonById);

export default router;
