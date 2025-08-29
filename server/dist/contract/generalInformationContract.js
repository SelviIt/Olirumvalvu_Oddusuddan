"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.externalSupportAndFamilyLossSchema = exports.capitalAndFinancialRecordSchema = exports.createBusinessPlanAndOtherInformationSchema = exports.createDisabledPersonSchema = exports.createGeneralInformationSchema = void 0;
const zod_1 = require("zod");
exports.createGeneralInformationSchema = zod_1.z.object({
    codeNo: zod_1.z.string(),
    groupName: zod_1.z.string(),
    evaluationDate: zod_1.z
        .string(),
    evaluatorName: zod_1.z.string(),
    headOfHousehold: zod_1.z.string(),
    address: zod_1.z.object({
        district: zod_1.z.string(),
        dsDivision: zod_1.z.string(),
        gsDivision: zod_1.z.string(),
        addressDescription: zod_1.z.string().optional(),
        phoneNumber: zod_1.z.string().optional(),
    }),
    informationProvider: zod_1.z.object({
        id: zod_1.z.number().optional(),
        providerName: zod_1.z.string(),
        relationship: zod_1.z.string(),
        gender: zod_1.z.string().optional(),
        dob: zod_1.z.union([zod_1.z.date(), zod_1.z.string()]),
        nicNumber: zod_1.z.string().optional(),
        civilStatus: zod_1.z.string().optional(),
        createdAt: zod_1.z.union([zod_1.z.date(), zod_1.z.string()]).optional(),
        updatedAt: zod_1.z.union([zod_1.z.date(), zod_1.z.string()]).optional(),
    }),
    familyMembers: zod_1.z.array(zod_1.z.object({
        firstName: zod_1.z.string().optional(),
        lastName: zod_1.z.string(),
        gender: zod_1.z.string(),
        relationship: zod_1.z.string(),
        dob: zod_1.z
            .string()
            .optional(),
        profession: zod_1.z.string().optional(),
        civilStatus: zod_1.z.string().optional(),
    })),
});
exports.createDisabledPersonSchema = zod_1.z.object({
    generalInformationId: zod_1.z.number(),
    firstName: zod_1.z.string(),
    lastName: zod_1.z.string(),
    gender: zod_1.z.string(),
    dob: zod_1.z
        .string()
        .transform((dob) => new Date(dob))
        .refine((dob) => !isNaN(dob.getTime()), {
        message: "Invalid date format",
    }).optional(),
    nicNumber: zod_1.z.string(),
    civilStatus: zod_1.z.string(),
    phoneNumber: zod_1.z.string(),
    disabilityInformation: zod_1.z.array(zod_1.z.object({
        vulnerablePart: zod_1.z.string(),
        disabilityType: zod_1.z.string(),
        explainTypeOfDisability: zod_1.z.string(),
        reasonOfDisability: zod_1.z.string(),
        yearOfDisability: zod_1.z.string(),
        toolsAreUsed: zod_1.z.array(zod_1.z.object({
            toolName: zod_1.z.string(),
            notes: zod_1.z.string(),
        })),
    })),
    assessedNeed: zod_1.z.object({
        movingEquipment: zod_1.z.string(),
        alternativeToDailyActivities: zod_1.z.string(),
        homeModifications: zod_1.z.string(),
        ownershipOfLand: zod_1.z.string(),
        typeOfHouse: zod_1.z.string(),
        charactorOfStools: zod_1.z.string(),
        drinkingWater: zod_1.z.string(),
        durationForDrinkingWater: zod_1.z.string(),
        electricityFacility: zod_1.z.string(),
        modificationInInstruments: zod_1.z.string(),
        trainingsSoftTechnicalSkills: zod_1.z.string(),
        helpNeededToBoostSelfConfidence: zod_1.z.string(),
    }),
    identifiedIssue: zod_1.z.object({
        vulnerablePart: zod_1.z.string(),
        explain: zod_1.z.string(),
    }),
});
exports.createBusinessPlanAndOtherInformationSchema = zod_1.z.object({
    generalInformationId: zod_1.z.number(),
    proposedProject: zod_1.z.string(),
    conductPerson: zod_1.z.string(),
    strengths: zod_1.z.string(),
    weaknesses: zod_1.z.string(),
    expectedMonthlyIncome: zod_1.z.number(),
    otherInformationAboutDisabledPerson: zod_1.z.object({
        generalInformationId: zod_1.z.number(),
        movement: zod_1.z.string(),
        selfCare: zod_1.z.string(),
        educationQualifications: zod_1.z.string(),
        technologySkills: zod_1.z.string(),
        financialAccountingSkills: zod_1.z.string(),
        marketingSkills: zod_1.z.string(),
        experience: zod_1.z.string(),
        explainExperience: zod_1.z.string(),
        personality: zod_1.z.string(),
        mindObstacle: zod_1.z.string(),
        environment: zod_1.z.string(),
        identifiedFacilitiesImprove: zod_1.z.string(),
        planForImprovement: zod_1.z.string(),
        identifiedNeeds: zod_1.z.string(),
        notes: zod_1.z.string(),
        moderatorComment: zod_1.z.string(),
        earningBeforeDisability: zod_1.z.string(),
        earningCurrently: zod_1.z.string(),
        futurePlan: zod_1.z.string(),
    }),
});
exports.capitalAndFinancialRecordSchema = zod_1.z.object({
    capitalRecord: zod_1.z.array(zod_1.z.object({
        capitalMainType: zod_1.z.string(),
        capitalType: zod_1.z.string(),
        capitalDetails: zod_1.z.string(),
        capitalCount: zod_1.z.string(),
        notes: zod_1.z.string(),
        generalInformationId: zod_1.z.number(),
    })),
    financialRecord: zod_1.z.array(zod_1.z.object({
        incomeExpence: zod_1.z.string(),
        inExDescription: zod_1.z.string(),
        amount: zod_1.z.string(),
        monthOfYear: zod_1.z.string().optional(),
        who: zod_1.z.string().optional(),
        generalInformationId: zod_1.z.number(),
    })),
});
exports.externalSupportAndFamilyLossSchema = zod_1.z.object({
    externalSupport: zod_1.z.array(zod_1.z.object({
        organizationType: zod_1.z.string(),
        organizationName: zod_1.z.string(),
        typeOfAssistance: zod_1.z.string(),
        itemDescription: zod_1.z.string(),
        dateReceived: zod_1.z
            .string()
            .transform((dob) => new Date(dob))
            .refine((dob) => !isNaN(dob.getTime()), {
            message: "Invalid date format",
        }),
        notes: zod_1.z.string(),
        generalInformationId: zod_1.z.number(),
    })),
    geoLocation: zod_1.z.object({
        name: zod_1.z.string(),
        lat: zod_1.z.number(),
        lng: zod_1.z.number(),
        locationTakenViaPhone: zod_1.z.string(),
        generalInformationId: zod_1.z.number(),
    }),
    familyLoss: zod_1.z.array(zod_1.z.object({
        typeOfLoss: zod_1.z.string(),
        detailOfLoss: zod_1.z.string(),
        amountDescription: zod_1.z.string(),
        incidentDate: zod_1.z
            .string()
            .transform((dob) => new Date(dob))
            .refine((dob) => !isNaN(dob.getTime()), {
            message: "Invalid date format",
        }),
        reasonForLoss: zod_1.z.string(),
        notes: zod_1.z.string(),
        receivedCompensation: zod_1.z.string(),
        compensationDetails: zod_1.z.string(),
        generalInformationId: zod_1.z.number(),
    })),
    confirmation: zod_1.z.array(zod_1.z.object({
        hasconfirmation: zod_1.z.boolean(),
        confirmerType: zod_1.z.string(),
        confirmerName: zod_1.z.string(),
        confirmDate: zod_1.z
            .string()
            .transform((dob) => new Date(dob))
            .refine((dob) => !isNaN(dob.getTime()), {
            message: "Invalid date format",
        }),
        confirmerSignature: zod_1.z.string(),
        generalInformationId: zod_1.z.number(),
    })),
});
