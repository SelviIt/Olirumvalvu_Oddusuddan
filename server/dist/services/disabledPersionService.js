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
exports.disabledPersonService = void 0;
const prisma_1 = require("../config/prisma");
const transformDate = (date) => {
    return typeof date === "string" ? new Date(date) : date;
};
exports.disabledPersonService = {
    // Create a new DisabledPerson entry
    create: (data) => __awaiter(void 0, void 0, void 0, function* () {
        const existingData = yield prisma_1.prisma.generalInformation.findUnique({
            where: {
                id: data.generalInformationId,
            },
        });
        if (!existingData) {
            throw new Error("General Information not found");
        }
        const disabledPersonData = yield prisma_1.prisma.disabledPerson.create({
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                gender: data.gender,
                dob: transformDate(data.dob),
                nicNumber: data.nicNumber,
                civilStatus: data.civilStatus,
                phoneNumber: data.phoneNumber,
                generalInformationId: data.generalInformationId,
                disabilityInformation: {
                    create: data.disabilityInformation.map((disInfo) => ({
                        vulnerablePart: disInfo.vulnerablePart,
                        disabilityType: disInfo.disablityType,
                        explainTypeOfDisability: disInfo.explainTypeOfDisability,
                        reasonOfDisability: disInfo.reasonOfDisability,
                        yearOfDisability: disInfo.yearOfDisability,
                        toolsAreUsed: {
                            create: disInfo.toolsAreUsed.map((tool) => ({
                                toolName: tool.toolName,
                                notes: tool.notes,
                            })),
                        },
                    })),
                },
                assessedNeed: {
                    create: Object.assign({}, data.assessedNeed),
                },
                identifiedIssue: {
                    create: Object.assign({}, data.identifiedIssue),
                },
            },
            include: {
                disabilityInformation: {
                    include: {
                        toolsAreUsed: true,
                    },
                },
                assessedNeed: true,
                identifiedIssue: true,
            },
        });
        return disabledPersonData;
    }),
    // Fetch All DisabledPerson
    getAll: (generalInformationId) => __awaiter(void 0, void 0, void 0, function* () {
        const disabledPersons = yield prisma_1.prisma.disabledPerson.findMany({
            where: {
                generalInformationId,
            },
            include: {
                disabilityInformation: {
                    include: {
                        toolsAreUsed: true,
                    },
                },
                assessedNeed: true,
                identifiedIssue: true,
            },
        });
        return disabledPersons;
    }),
    // Fetch DisabledPerson by ID
    getById: (id) => __awaiter(void 0, void 0, void 0, function* () {
        const disabledPerson = yield prisma_1.prisma.disabledPerson.findMany({
            where: { generalInformationId: id },
            include: {
                disabilityInformation: {
                    include: {
                        toolsAreUsed: true,
                    },
                },
                assessedNeed: true,
                identifiedIssue: true,
            },
        });
        if (!disabledPerson) {
            throw new Error("DisabledPerson not found");
        }
        return disabledPerson;
    }),
    // Update DisabledPerson details
    //   update: async (id: number, data: Partial<CreateDisabledPersonType>) => {
    //     const disabledPerson = await prisma.disabledPerson.findUnique({ where: { id } });
    //     if (!disabledPerson) {
    //       throw new Error("DisabledPerson not found");
    //     }
    //     const updatedDisabledPerson = await prisma.disabledPerson.update({
    //       where: { id },
    //       data: {
    //         ...data,
    //         dob: data.dob ? transformDate(data.dob) : undefined,
    //         disabilityInformation: data.disabilityInformation
    //           ? {
    //               deleteMany: {}, // Clear existing relationships
    //               create: data.disabilityInformation.map((disInfo) => ({
    //                 disabilityType: disInfo.disablityType,
    //                 explainTypeOfDisability: disInfo.explainTypeOfDisability,
    //                 reasonOfDisability: disInfo.reasonOfDisability,
    //                 yearOfDisability: disInfo.yearOfDisability,
    //                 toolsAreUsed: {
    //                   create: disInfo.toolsAreUsed.map((tool) => ({
    //                     toolName: tool.toolName,
    //                     notes: tool.notes,
    //                   })),
    //                 },
    //               })),
    //             }
    //           : undefined,
    //         assessedNeed: data.assessedNeed
    //           ? {
    //               upsert: {
    //                 create: data.assessedNeed,
    //                 update: {
    //                   where: { id: disabledPerson.assessedNeed?.id || 0 }, // Provide the ID of the existing record
    //                   data: data.assessedNeed,
    //                 },
    //               },
    //             }
    //           : undefined,
    //         identifiedIssue: data.identifiedIssue
    //           ? {
    //               upsert: {
    //                 create: data.identifiedIssue,
    //                 update: {
    //                   where: { id: disabledPerson.identifiedIssue?.id || 0 }, // Provide the ID of the existing record
    //                   data: data.identifiedIssue,
    //                 },
    //               },
    //             }
    //           : undefined,
    //       },
    //     });
    //     return updatedDisabledPerson;
    //   },
    // Delete DisabledPerson by ID
    delete: (id) => __awaiter(void 0, void 0, void 0, function* () {
        const disabledPerson = yield prisma_1.prisma.disabledPerson.findUnique({
            where: { id },
        });
        if (!disabledPerson) {
            throw new Error("DisabledPerson not found");
        }
        yield prisma_1.prisma.disabledPerson.delete({ where: { id } });
        return { message: "DisabledPerson deleted successfully" };
    }),
};
