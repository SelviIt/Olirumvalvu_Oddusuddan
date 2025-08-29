"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAssessedNeedSchema = void 0;
// contracts/assessedNeedContract.js
const zod_1 = require("zod");
exports.createAssessedNeedSchema = zod_1.z.object({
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
    disabledPersonId: zod_1.z.number(),
});
