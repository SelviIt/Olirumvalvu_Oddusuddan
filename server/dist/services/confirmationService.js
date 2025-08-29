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
exports.deleteConfirmationService = exports.updateConfirmationService = exports.getConfirmationService = exports.createConfirmationService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createConfirmationService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.confirmation.create({ data });
});
exports.createConfirmationService = createConfirmationService;
const getConfirmationService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.confirmation.findMany({
        where,
        take,
        skip
    });
});
exports.getConfirmationService = getConfirmationService;
const updateConfirmationService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.confirmation.update({
        where: { id },
        data
    });
});
exports.updateConfirmationService = updateConfirmationService;
const deleteConfirmationService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.confirmation.delete({ where: { id } });
});
exports.deleteConfirmationService = deleteConfirmationService;
