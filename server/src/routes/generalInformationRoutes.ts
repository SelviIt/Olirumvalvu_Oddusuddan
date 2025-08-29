import express from "express";
import { generalInformationController } from "../controllers/generalInformationController";
import { autenticate } from "../middlewares/authMiddleware";

const router = express.Router();

router.post(
  "/",
  autenticate,
  generalInformationController.createGeneralInformation
);
router.get(
  "/",
  autenticate,
  generalInformationController.getGeneralInformation
);
router.get(
  "/single",
  autenticate,
  generalInformationController.getGeneralInformationByQuery
);
router.get(
  "/getByCodeNo",
  autenticate,
  generalInformationController.getByCodeNo
);
router.get(
  "/:id",
  autenticate,
  generalInformationController.getGeneralInformationById
);

router.put(
  "/delete",
  autenticate,
  generalInformationController.deleteGeneralInformation
);

export default router;
