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
exports.generalInformationService = void 0;
const prisma_1 = require("../config/prisma");
const transformDate = (date) => {
    return typeof date === "string" ? new Date(date) : date;
};
exports.generalInformationService = {
    createGeneralInformation: (data) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        try {
            const generalInformation = yield prisma_1.prisma.generalInformation.create({
                data: {
                    codeNo: data.codeNo,
                    groupName: data.groupName,
                    evaluationDate: transformDate(data.evaluationDate),
                    evaluatorName: data.evaluatorName,
                    headOfHousehold: data.headOfHousehold,
                    address: {
                        create: Object.assign({}, data.address),
                    },
                    informationProvider: {
                        create: Object.assign(Object.assign({}, data.informationProvider), { dob: transformDate(data.informationProvider.dob) }),
                    },
                    familyMembers: {
                        create: ((_a = data.familyMembers) === null || _a === void 0 ? void 0 : _a.map((member) => (Object.assign(Object.assign({}, member), { dob: transformDate(member.dob), civilStatus: member.civilStatus })))) || [],
                    },
                },
                include: {
                    address: true,
                    informationProvider: true,
                    familyMembers: true,
                },
            });
            return generalInformation;
        }
        catch (error) {
            console.error("Error creating general information:", error);
            throw new Error("Failed to create general information");
        }
    }),
    getAllGeneralInformation: (params) => __awaiter(void 0, void 0, void 0, function* () {
        const { page = 1, limit = 10, search, codeNo, groupName } = params || {};
        const skip = (page - 1) * limit;
        const take = limit;
        const where = {
            AND: [
                search
                    ? {
                        OR: [
                            { groupName: { contains: search, mode: "insensitive" } },
                            { codeNo: { contains: search, mode: "insensitive" } },
                            { evaluatorName: { contains: search, mode: "insensitive" } },
                        ],
                    }
                    : undefined,
                codeNo ? { codeNo } : undefined,
                groupName ? { groupName } : undefined,
            ].filter(Boolean),
        };
        const generalInformation = yield prisma_1.prisma.generalInformation.findMany({
            where,
            take,
            skip,
            select: {
                id: true,
                codeNo: true,
                groupName: true,
                evaluationDate: true,
                evaluatorName: true,
                headOfHousehold: true,
                familyMembers: true,
                address: true,
                informationProvider: true,
            },
            orderBy: { createdAt: "desc" },
        });
        const total = yield prisma_1.prisma.generalInformation.count({ where });
        return { data: generalInformation, total };
    }),
    getGeneralInformationById: (id, codeNo) => __awaiter(void 0, void 0, void 0, function* () {
        const generatlInformation = yield prisma_1.prisma.generalInformation.findUnique({
            where: {
                id: id ? id : undefined,
                codeNo: codeNo ? codeNo : undefined
            },
            select: {
                codeNo: true,
                groupName: true,
                evaluationDate: true,
                evaluatorName: true,
                headOfHousehold: true,
                familyMembers: true,
                address: true,
                informationProvider: true,
            },
        });
        if (!generatlInformation) {
            throw new Error("Information not found");
        }
        return generatlInformation;
    }),
};
