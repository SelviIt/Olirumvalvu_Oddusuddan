"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const capitalDetailsController_1 = require("../controllers/capitalDetailsController");
const router = express_1.default.Router();
router.post("/", capitalDetailsController_1.capitalDetailsController.createCapitalDetails);
router.get("/", capitalDetailsController_1.capitalDetailsController.getCapitalDetails);
router.put("/", capitalDetailsController_1.capitalDetailsController.updateCapitalDetails);
exports.default = router;
