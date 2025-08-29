"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dropdownController_1 = require("../controllers/dropdownController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = express_1.default.Router();
router.get("/", authMiddleware_1.autenticate, dropdownController_1.dropdownController.getAllDropdowns);
router.post("/", authMiddleware_1.autenticate, (0, authMiddleware_1.authorize)(["SuperAdmin"]), dropdownController_1.dropdownController.createDropdown);
router.get("/:id", authMiddleware_1.autenticate, dropdownController_1.dropdownController.getDropdownById);
router.put("/:id", authMiddleware_1.autenticate, (0, authMiddleware_1.authorize)(["SuperAdmin"]), dropdownController_1.dropdownController.updateDropdown);
router.delete("/:id", authMiddleware_1.autenticate, (0, authMiddleware_1.authorize)(["SuperAdmin"]), dropdownController_1.dropdownController.deleteDropdown);
exports.default = router;
