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
exports.deleteOtherInformationService = exports.updateOtherInformationService = exports.getOtherInformationService = exports.createOtherInformationService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createOtherInformationService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.otherInformationAboutDisabledPerson.create({ data });
});
exports.createOtherInformationService = createOtherInformationService;
const getOtherInformationService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.otherInformationAboutDisabledPerson.findMany({
        where,
        take,
        skip
    });
});
exports.getOtherInformationService = getOtherInformationService;
const updateOtherInformationService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.otherInformationAboutDisabledPerson.update({
        where: { id },
        data
    });
});
exports.updateOtherInformationService = updateOtherInformationService;
const deleteOtherInformationService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma.otherInformationAboutDisabledPerson.delete({ where: { id } });
});
exports.deleteOtherInformationService = deleteOtherInformationService;
