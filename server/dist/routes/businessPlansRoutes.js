"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const businessPlanController_1 = require("../controllers/businessPlanController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = express_1.default.Router();
router.post("/", authMiddleware_1.autenticate, businessPlanController_1.businessPlanController.createBusinessPlanController);
router.get("/", businessPlanController_1.businessPlanController.getBusinessPlanController);
router.put("/", authMiddleware_1.autenticate, businessPlanController_1.businessPlanController.updateBusinessPlanController);
exports.default = router;
