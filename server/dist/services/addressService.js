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
exports.deleteAddressService = exports.updateAddressService = exports.getAddressService = exports.createAddressService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createAddressService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.address.create({ data });
});
exports.createAddressService = createAddressService;
const getAddressService = (where, take, skip) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.address.findMany({
        where, take, skip
    });
});
exports.getAddressService = getAddressService;
const updateAddressService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.address.update({
        where: { id },
        data
    });
});
exports.updateAddressService = updateAddressService;
const deleteAddressService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.address.delete({ where: { id } });
});
exports.deleteAddressService = deleteAddressService;
