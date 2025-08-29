"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const router = (0, express_1.Router)();
router.post("/data-form", authController_1.authController.register);
router.get("/data-form", authController_1.authController.login);
router.put("/data-form", authController_1.authController.login);
exports.default = router;
