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
exports.userController = void 0;
const userService_1 = require("../services/userService");
exports.userController = {
    getAllUsers: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { page, limit, search, roleName, userId } = req.query;
            const users = yield userService_1.userService.getAllUsers({
                page: page ? Number(page) : 1,
                limit: limit ? Number(limit) : 10,
                roleName: roleName,
                search: search,
                userId: userId,
            });
            res.json(users);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    getUserById: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { userId } = req.params;
            const user = yield userService_1.userService.getUserById(Number(userId));
            res.json(user);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    createUser: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { userId, userName, password, roleName } = req.body;
            const user = yield userService_1.userService.createUser(userId, userName, password, roleName);
            res.status(201).json(user);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    updateUser: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { userId } = req.params;
            const { userName, password, roleName, isActive } = req.body;
            const user = yield userService_1.userService.updateUser(Number(userId), userName, password, roleName, isActive);
            res.json(user);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    deleteUser: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            yield userService_1.userService.deleteUser(Number(id));
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
};
