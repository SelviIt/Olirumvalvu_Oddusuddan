// routes/assessedNeedRoutes.js
import express from 'express';
import {
  create,
  getAssitanceDetailController,
  update,
  remove,
} from '../controllers/assistanceDetailsController';

const router = express.Router();

router.post('/',  create);
// router.get('/:id', getById);
router.get('/', getAssitanceDetailController);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;
