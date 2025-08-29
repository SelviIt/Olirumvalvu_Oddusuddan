"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const generalInformationController_1 = require("../controllers/generalInformationController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = express_1.default.Router();
router.post("/", authMiddleware_1.autenticate, generalInformationController_1.generalInformationController.createGeneralInformation);
router.get("/", 
// autenticate,
generalInformationController_1.generalInformationController.getGeneralInformation);
router.get("/single", 
// autenticate,
generalInformationController_1.generalInformationController.getGeneralInformationByQuery);
router.get("/:id", 
// autenticate,
generalInformationController_1.generalInformationController.getGeneralInformationById);
exports.default = router;
