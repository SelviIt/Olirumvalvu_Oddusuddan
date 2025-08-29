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
exports.deleteExternalSupportService = exports.updateExternalSupportService = exports.getExternalSupportService = exports.createExternalSupportService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createExternalSupportService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.externalSupport.create({
        data
    });
});
exports.createExternalSupportService = createExternalSupportService;
const getExternalSupportService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.externalSupport.findMany({
        where,
        take,
        skip
    });
});
exports.getExternalSupportService = getExternalSupportService;
const updateExternalSupportService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.externalSupport.update({
        where: { id },
        data
    });
});
exports.updateExternalSupportService = updateExternalSupportService;
const deleteExternalSupportService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.externalSupport.delete({
        where: { id }
    });
});
exports.deleteExternalSupportService = deleteExternalSupportService;
