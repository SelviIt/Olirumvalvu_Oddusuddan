import express from 'express';
import {businessPlanController} from "../controllers/businessPlanController";
import { autenticate } from '../middlewares/authMiddleware';

const router = express.Router();

router.post("/", autenticate, businessPlanController.createBusinessPlanController);
router.get("/", businessPlanController.getBusinessPlanController);
router.put("/",autenticate, businessPlanController.updateBusinessPlanController);

export default router