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
exports.deleteInformationProviderService = exports.updateInformationProviderService = exports.getInformationProviderService = exports.createInformationProviderService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createInformationProviderService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.informationProvider.create({ data });
});
exports.createInformationProviderService = createInformationProviderService;
const getInformationProviderService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.informationProvider.findMany({
        where,
        take,
        skip
    });
});
exports.getInformationProviderService = getInformationProviderService;
const updateInformationProviderService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.informationProvider.update({
        where: { id },
        data
    });
});
exports.updateInformationProviderService = updateInformationProviderService;
const deleteInformationProviderService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.informationProvider.delete({
        where: { id }
    });
});
exports.deleteInformationProviderService = deleteInformationProviderService;
