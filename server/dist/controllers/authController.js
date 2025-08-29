"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const authService_1 = require("../services/authService");
const generateToken_1 = require("../utils/generateToken");
exports.authController = {
    register: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { userId, userName, password, roleName } = req.body;
            const user = yield authService_1.authService.createUser(userId, userName, password, roleName);
            const token = (0, generateToken_1.generateToken)(user.userId, user.roleName);
            if (!user) {
                res.status(404).json({ message: "User not found" });
                return;
            }
            res.status(201).json({ user, token });
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    login: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { userId, password } = req.body;
            if (!userId || !password) {
                res.status(400).json({ message: "User ID and password are required" });
                return;
            }
            const user = yield authService_1.authService.loginUser(userId, password);
            const token = (0, generateToken_1.generateToken)(user.userId, user.roleName);
            res.json({ message: "Login successful", token });
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
};
