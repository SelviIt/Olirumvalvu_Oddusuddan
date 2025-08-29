import express from 'express';

import { autenticate } from '../middlewares/authMiddleware';
import { submitFormController } from '../controllers/submitFormController';

const router = express.Router();

router.post("/", autenticate, submitFormController.submitFormData);
router.put("/",autenticate, submitFormController.updateFormData);

export default router