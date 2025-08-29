import express from 'express';
import {capitalDetailsController} from "../controllers/capitalDetailsController";
import { autenticate } from '../middlewares/authMiddleware';

const router = express.Router();

router.post("/", capitalDetailsController.createCapitalDetails);
router.get("/", capitalDetailsController.getCapitalDetails);
router.put("/", capitalDetailsController.updateCapitalDetails);

export default router