"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = express_1.default.Router();
router.get("/", authMiddleware_1.autenticate, userController_1.userController.getAllUsers);
router.get("/:userId", authMiddleware_1.autenticate, userController_1.userController.getUserById);
router.post("/", authMiddleware_1.autenticate, (0, authMiddleware_1.authorize)(["SuperAdmin"]), userController_1.userController.createUser);
router.put("/:userId", authMiddleware_1.autenticate, (0, authMiddleware_1.authorize)(["SuperAdmin"]), userController_1.userController.updateUser);
router.delete("/:userId", authMiddleware_1.autenticate, (0, authMiddleware_1.authorize)(["SuperAdmin"]), userController_1.userController.deleteUser);
exports.default = router;
