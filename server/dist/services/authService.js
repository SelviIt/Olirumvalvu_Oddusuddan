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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("../config/prisma");
exports.authService = {
    createUser: (userId, userName, password, roleName) => __awaiter(void 0, void 0, void 0, function* () {
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        const checkUser = yield prisma_1.prisma.user.findUnique({
            where: {
                userId,
            },
        });
        if (checkUser) {
            throw new Error("User already exists");
        }
        const user = yield prisma_1.prisma.user.create({
            data: {
                userId,
                userName,
                password: hashedPassword,
                roleName,
                isActive: true,
            },
        });
        return user;
    }),
    loginUser: (userId, password) => __awaiter(void 0, void 0, void 0, function* () {
        const user = yield prisma_1.prisma.user.findUnique({
            where: {
                userId,
            },
        });
        if (!user) {
            throw new Error("User not found");
        }
        const validPassword = yield bcryptjs_1.default.compare(password, user.password);
        if (!validPassword) {
            throw new Error("Invalid password");
        }
        return user;
    }),
};
