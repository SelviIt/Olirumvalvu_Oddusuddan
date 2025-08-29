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
exports.dropdownService = void 0;
const prisma_1 = require("../config/prisma");
exports.dropdownService = {
    getAllDropdowns: (params) => __awaiter(void 0, void 0, void 0, function* () {
        const { page = 1, limit = 10, search, filterType, itemType } = params || {};
        const skip = (page - 1) * limit;
        const take = limit;
        const where = {
            AND: [
                search
                    ? {
                        OR: [
                            { itemName: { contains: search, mode: "insensitive" } },
                            { itemType: { contains: search, mode: "insensitive" } },
                        ],
                    }
                    : undefined,
                itemType ? { itemType } : undefined,
                filterType ? { filterType } : undefined,
            ].filter(Boolean),
        };
        const dropdowns = yield prisma_1.prisma.dropdown.findMany({
            where,
            take,
            skip,
        });
        const total = yield prisma_1.prisma.dropdown.count({
            where,
        });
        return { data: dropdowns, total };
    }),
    getDropdownById: (id) => __awaiter(void 0, void 0, void 0, function* () {
        const dropdown = yield prisma_1.prisma.dropdown.findUnique({
            where: { id },
            select: {
                id: true,
                itemName: true,
                itemType: true,
                filterType: true,
                isActive: true,
                createdAt: true,
            },
        });
        if (!dropdown) {
            throw new Error("Dropdown not found");
        }
        return dropdown;
    }),
    createDropdown: (itemName, itemType, filterType) => __awaiter(void 0, void 0, void 0, function* () {
        return yield prisma_1.prisma.dropdown.create({
            data: {
                itemName,
                itemType,
                filterType,
                isActive: true,
            },
        });
    }),
    updateDropdown: (id, itemName, itemType, filterType, isActive) => __awaiter(void 0, void 0, void 0, function* () {
        const data = {};
        if (itemName) {
            data.itemName = itemName;
        }
        if (itemType) {
            data.itemType = itemType;
        }
        if (filterType) {
            data.filterType = filterType;
        }
        if (typeof isActive !== "undefined") {
            data.isActive = isActive;
        }
        return yield prisma_1.prisma.dropdown.update({
            where: { id },
            data,
        });
    }),
    deleteDropdown: (id) => __awaiter(void 0, void 0, void 0, function* () {
        return yield prisma_1.prisma.dropdown.delete({
            where: { id },
        });
    }),
};
