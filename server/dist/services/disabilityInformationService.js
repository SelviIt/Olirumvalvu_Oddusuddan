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
exports.deleteDisablityInformationService = exports.updateDisablityInformationService = exports.getDisablityInformationService = exports.createDisablityInformationService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createDisablityInformationService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.disabilityInformation.create({
        data
    });
});
exports.createDisablityInformationService = createDisablityInformationService;
const getDisablityInformationService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.disabilityInformation.findMany({
        where,
        take,
        skip,
    });
});
exports.getDisablityInformationService = getDisablityInformationService;
const updateDisablityInformationService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.disabilityInformation.update({
        where: { id },
        data
    });
});
exports.updateDisablityInformationService = updateDisablityInformationService;
const deleteDisablityInformationService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.disabilityInformation.delete({
        where: { id }
    });
});
exports.deleteDisablityInformationService = deleteDisablityInformationService;
