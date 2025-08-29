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
exports.deleteCapitalDetailsService = exports.updateCaptialDetailsService = exports.getCapitalDetailsService = exports.createCapitalDetailsService = void 0;
const prisma_1 = require("../config/prisma");
const createCapitalDetailsService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.capitalRecord.create({
        data: Object.assign({}, data),
    });
});
exports.createCapitalDetailsService = createCapitalDetailsService;
const getCapitalDetailsService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.capitalRecord.findMany({
        where,
        take,
        skip
    });
});
exports.getCapitalDetailsService = getCapitalDetailsService;
const updateCaptialDetailsService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.capitalRecord.update({
        where: { id },
        data,
    });
});
exports.updateCaptialDetailsService = updateCaptialDetailsService;
const deleteCapitalDetailsService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.capitalRecord.delete({
        where: { id }
    });
});
exports.deleteCapitalDetailsService = deleteCapitalDetailsService;
