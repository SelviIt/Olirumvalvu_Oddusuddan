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
exports.deleteAssitanceDetails = exports.updateAssitanceDetails = exports.getAssitanceDetail = exports.createAssitanceDetails = void 0;
// services/assessedNeedService.js
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createAssitanceDetails = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.assessedNeed.create({
        data,
    });
});
exports.createAssitanceDetails = createAssitanceDetails;
const getAssitanceDetail = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.assessedNeed.findMany({
        where,
        take,
        skip,
        include: {
            disabledPerson: true,
        },
    });
});
exports.getAssitanceDetail = getAssitanceDetail;
const updateAssitanceDetails = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.assessedNeed.update({
        where: { id },
        data,
    });
});
exports.updateAssitanceDetails = updateAssitanceDetails;
const deleteAssitanceDetails = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.assessedNeed.delete({
        where: { id },
    });
});
exports.deleteAssitanceDetails = deleteAssitanceDetails;
