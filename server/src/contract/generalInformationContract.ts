import { z } from "zod";

export const createGeneralInformationSchema = z.object({
  codeNo: z.string(),
  groupName: z.string(),
  evaluationDate: z.string(),
  evaluatorName: z.string(),
  headOfHousehold: z.string(),
  address: z.object({
    district: z.string(),
    dsDivision: z.string(),
    gsDivision: z.string(),
    addressDescription: z.string().optional(),
    phoneNumber: z.string().optional(),
  }),
  informationProvider: z.object({
    id: z.number().optional(),
    providerName: z.string(),
    relationship: z.string(),
    gender: z.string().optional(),
    dob: z.union([z.date(), z.string()]),
    nicNumber: z.string().optional(),
    civilStatus: z.string().optional(),
    createdAt: z.union([z.date(), z.string()]).optional(),
    updatedAt: z.union([z.date(), z.string()]).optional(),
  }),
  familyMembers: z.array(
    z.object({
      firstName: z.string().optional(),
      lastName: z.string(),
      gender: z.string(),
      relationship: z.string(),
      dob: z.string().optional(),
      profession: z.string().optional(),
      civilStatus: z.string().optional(),
    })
  ),
});

export const createDisabledPersonSchema = z.object({
  generalInformationId: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  gender: z.string(),
  dob: z
    .string()
    .transform((dob) => new Date(dob))
    .refine((dob) => !isNaN(dob.getTime()), {
      message: "Invalid date format",
    })
    .optional(),
  nicNumber: z.string(),
  civilStatus: z.string(),
  phoneNumber: z.string(),
  disabilityInformation: z.array(
    z.object({
      vulnerablePart: z.string(),
      disabilityType: z.string(),
      explainTypeOfDisability: z.string(),
      reasonOfDisability: z.string(),
      yearOfDisability: z.string(),
      toolsAreUsed: z.array(
        z.object({
          toolName: z.string(),
          notes: z.string(),
        })
      ),
    })
  ),
  assessedNeed: z.object({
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
  }),
  identifiedIssue: z.object({
    vulnerablePart: z.string(),
    explain: z.string(),
  }),
});

export const getGeneralInformationQuerySchema = z.object({
  codeNo: z.string().optional(),
  id: z.string().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
  groupName: z.string().optional(),
  search: z.string().optional(),
});

export const createBusinessPlanAndOtherInformationSchema = z.object({
  generalInformationId: z.number(),
  proposedProject: z.string(),
  conductPerson: z.string(),
  strengths: z.string(),
  weaknesses: z.string(),
  expectedMonthlyIncome: z.string(),
  otherInformationAboutDisabledPerson: z.object({
    generalInformationId: z.number(),
    movement: z.string(),
    selfCare: z.string(),
    educationQualifications: z.string(),
    technologySkills: z.string(),
    financialAccountingSkills: z.string(),
    marketingSkills: z.string(),
    experience: z.string(),
    explainExperience: z.string(),
    personality: z.string(),
    mindObstacle: z.string(),
    environment: z.string(),
    identifiedFacilitiesImprove: z.string(),
    planForImprovement: z.string(),
    identifiedNeeds: z.string(),
    notes: z.string(),
    moderatorComment: z.string(),
    earningBeforeDisability: z.string(),
    earningCurrently: z.string(),
    futurePlan: z.string(),
  }),
});

export const capitalAndFinancialRecordSchema = z.object({
  capitalRecord: z.array(
    z.object({
      capitalMainType: z.string(),
      capitalType: z.string(),
      capitalDetails: z.string(),
      capitalCount: z.string(),
      notes: z.string(),
      generalInformationId: z.number(),
    })
  ),
  financialRecord: z.array(
    z.object({
      incomeExpence: z.string(),
      inExDescription: z.string(),
      amount: z.string(),
      monthOfYear: z.string().optional(),
      who: z.string().optional(),
      generalInformationId: z.number(),
    })
  ),
});

export const externalSupportAndFamilyLossSchema = z.object({
  externalSupport: z.array(
    z.object({
      organizationType: z.string(),
      organizationName: z.string(),
      typeOfAssistance: z.string(),
      itemDescription: z.string(),
      dateReceived: z
        .string()
        .transform((dob) => new Date(dob))
        .refine((dob) => !isNaN(dob.getTime()), {
          message: "Invalid date format",
        }),
      notes: z.string(),
      generalInformationId: z.number(),
    })
  ),
  geoLocation: z.object({
    name: z.string(),
    lat: z.number(),
    lng: z.number(),
    locationTakenViaPhone: z.string(),
    generalInformationId: z.number(),
  }),
  familyLoss: z.array(
    z.object({
      typeOfLoss: z.string(),
      detailOfLoss: z.string(),
      amountDescription: z.string(),
      incidentDate: z
        .string()
        .transform((dob) => new Date(dob))
        .refine((dob) => !isNaN(dob.getTime()), {
          message: "Invalid date format",
        }),
      reasonForLoss: z.string(),
      notes: z.string(),
      receivedCompensation: z.string(),
      compensationDetails: z.string(),
      generalInformationId: z.number(),
    })
  ),
  confirmation: z.array(
    z.object({
      hasconfirmation: z.boolean(),
      confirmerType: z.string(),
      confirmerName: z.string(),
      confirmDate: z
        .string()
        .transform((dob) => new Date(dob))
        .refine((dob) => !isNaN(dob.getTime()), {
          message: "Invalid date format",
        }),
      confirmerSignature: z.string(),
      generalInformationId: z.number(),
    })
  ),
});
