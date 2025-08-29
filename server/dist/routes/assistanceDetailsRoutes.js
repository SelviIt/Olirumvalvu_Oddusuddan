"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// routes/assessedNeedRoutes.js
const express_1 = __importDefault(require("express"));
const assistanceDetailsController_1 = require("../controllers/assistanceDetailsController");
const router = express_1.default.Router();
router.post('/', assistanceDetailsController_1.create);
// router.get('/:id', getById);
router.get('/', assistanceDetailsController_1.getAssitanceDetailController);
router.put('/:id', assistanceDetailsController_1.update);
router.delete('/:id', assistanceDetailsController_1.remove);
exports.default = router;
