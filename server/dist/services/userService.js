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
exports.userService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("../config/prisma");
exports.userService = {
    getAllUsers: (params) => __awaiter(void 0, void 0, void 0, function* () {
        const { page = 1, limit = 10, search, roleName, userId } = params || {};
        const skip = (page - 1) * limit;
        const take = limit;
        const where = {
            AND: [
                search
                    ? {
                        OR: [
                            { userName: { contains: search, mode: "insensitive" } },
                            { userId: { contains: search, mode: "insensitive" } },
                        ],
                    }
                    : undefined,
                userId ? { userId } : undefined,
                roleName ? { roleName } : undefined,
            ].filter(Boolean),
        };
        const users = yield prisma_1.prisma.user.findMany({
            where,
            take,
            skip,
            orderBy: { createdAt: "desc" },
        });
        const total = yield prisma_1.prisma.user.count({ where });
        return { data: users, total };
    }),
    getUserById: (id) => __awaiter(void 0, void 0, void 0, function* () {
        const user = yield prisma_1.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                userId: true,
                userName: true,
                roleName: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!user)
            throw new Error("User not found");
        return user;
    }),
    createUser: (userId, userName, password, roleName) => __awaiter(void 0, void 0, void 0, function* () {
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        return yield prisma_1.prisma.user.create({
            data: {
                userId,
                userName,
                password: hashedPassword,
                roleName,
                isActive: true,
            },
        });
    }),
    updateUser: (id, userName, password, roleName, isActive) => __awaiter(void 0, void 0, void 0, function* () {
        const data = {};
        if (userName) {
            data.userName = userName;
        }
        if (password) {
            data.password = yield bcryptjs_1.default.hash(password, 10);
        }
        if (roleName) {
            data.roleName = roleName;
        }
        if (typeof isActive !== "undefined") {
            data.isActive = isActive;
        }
        return yield prisma_1.prisma.user.update({
            where: { id },
            data,
        });
    }),
    deleteUser: (id) => __awaiter(void 0, void 0, void 0, function* () {
        return yield prisma_1.prisma.user.delete({ where: { id } });
    }),
};
