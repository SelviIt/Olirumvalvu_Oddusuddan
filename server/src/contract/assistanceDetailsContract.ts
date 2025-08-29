// contracts/assessedNeedContract.js
import { z } from 'zod';

export const createAssessedNeedSchema = z.object({
  movingEquipment: z.string(),
  alternativeToDailyActivities: z.string(),
  homeModifications: z.string(),
  ownershipOfLand: z.string(),
  typeOfHouse: z.string(),
  charactorOfStools: z.string(),
  drinkingWater: z.string(),
  durationForDrinkingWater: z.string(),
  electricityFacility: z.string(),
  modificationInInstruments: z.string(),
  trainingsSoftTechnicalSkills: z.string(),
  helpNeededToBoostSelfConfidence: z.string(),
  disabledPersonId: z.number(),
});


