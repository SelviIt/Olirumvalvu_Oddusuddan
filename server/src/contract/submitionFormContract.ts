import { z } from "zod";

export const DisabledPersonSchema = z.object({
  id: z.number().optional(),
  firstName: z.string(),
  lastName: z.string(),
  dob: z.string(),
  profileImage: z.string().optional(),
  nicNumber: z.string().optional(),
  civilStatus: z.string().optional(),
  phoneNumber: z.string().optional(),
  gender: z.string(),
  disabilityInformation: z
    .array(
      z.object({
        id: z.number().optional(),
        disabilityType: z.string(),
        explainTypeOfDisability: z.string().optional(),
        reasonOfDisability: z.string(),
        yearOfDisability: z.string(),
        vulnerablePart: z.string(),
        toolsAreUsed: z
          .object({
            id: z.number().optional(),
            toolName: z.array(z.string()).optional(),
            notes: z.string().optional(),
          })
          .optional(),
        createdAt: z.string().optional(),
        updatedAt: z.string().optional(),
      })
    )
    .optional(),
  assessedNeed: z
    .object({
      id: z.number().optional(),
      movingEquipment: z.string().optional(),
      alternativeToDailyActivities: z.string().optional(),
      homeModifications: z.string().optional(),
      ownershipOfLand: z.string(),
      typeOfHouse: z.string(),
      charactorOfStools: z.string(),
      drinkingWater: z.string(),
      durationForDrinkingWater: z.string().optional(),
      electricityFacility: z.string(),
      modificationInInstruments: z.string().optional(),
      trainingsSoftTechnicalSkills: z.string().optional(),
      helpNeededToBoostSelfConfidence: z.string().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
    })
    .optional(),
  identifiedIssue: z
    .array(
      z.object({
        id: z.number().optional(),
        vulnerablePart: z.string(),
        explain: z.string(),
        createdAt: z.string().optional(),
        updatedAt: z.string().optional(),
      })
    )
    .optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const InformationProviderSchema = z.object({
  id: z.number().optional(),
  providerName: z.string(),
  relationship: z.string(),
  gender: z.string().optional(),
  dob: z.string().optional(),
  nicNumber: z.string().optional(),
  civilStatus: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const AddressSchema = z.object({
  id: z.number().optional(),
  district: z.string(),
  dsDivision: z.string(),
  gsDivision: z.string(),
  addressDescription: z.string().optional(),
  phoneNumber: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const FamilyMemberSchema = z.object({
  id: z.number().optional(),
  firstName: z.string().optional(),
  lastName: z.string(),
  relationship: z.string(),
  gender: z.string(),
  dob: z.string().optional(),
  profession: z.string().optional(),
  civilStatus: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const BusinessPlanSchema = z.object({
  id: z.number().optional(),
  proposedProject: z.string(),
  conductPerson: z.string(),
  strengths: z.string().optional(),
  weaknesses: z.string().optional(),
  expectedMonthlyIncome: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const OtherInformationAboutDisabledPersonSchema = z.object({
  id: z.number().optional(),
  movement: z.string(),
  selfCare: z.string(),
  educationQualifications: z.string(),
  technologySkills: z.string().optional(),
  financialAccountingSkills: z.string().optional(),
  marketingSkills: z.string().optional(),
  experience: z.string().optional(),
  explainExperience: z.string().optional(),
  personality: z.string().optional(),
  mindObstacle: z.string().optional(),
  environment: z.string().optional(),
  identifiedFacilitiesImprove: z.string().optional(),
  planForImprovement: z.string().optional(),
  identifiedNeeds: z.string().optional(),
  notes: z.string().optional(),
  moderatorComment: z.string().optional(),
  earningBeforeDisability: z.string().optional(),
  earningCurrently: z.string().optional(),
  futurePlan: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const CapitalRecordSchema = z.object({
  id: z.number().optional(),
  capitalMainType: z.string(),
  capitalType: z.string().optional(),
  capitalDetails: z.string(),
  capitalCount: z.string().optional(),
  notes: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const FinancialRecordSchema = z.object({
  id: z.number().optional(),
  incomeExpence: z.string(),
  inExDescription: z.string(),
  amount: z.string(),
  monthOfYear: z.string().optional(),
  who: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const ExternalSupportSchema = z.object({
  id: z.number().optional(),
  organizationType: z.string(),
  organizationName: z.string(),
  typeOfAssistance: z.string(),
  itemDescription: z.string().optional(),
  dateReceived: z.string().optional(),
  notes: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const GeoLocationSchema = z.object({
  id: z.number().optional(),
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  locationTakenViaPhone: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const FamilyLossSchema = z.object({
  id: z.number().optional(),
  typeOfLoss: z.string(),
  detailOfLoss: z.string(),
  amountDescription: z.string().optional(),
  incidentDate: z.string(),
  reasonForLoss: z.string(),
  notes: z.string().optional(),
  receivedCompensation: z.string(),
  compensationDetails: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const ConfirmationSchema = z.object({
  id: z.number().optional(),
  hasconfirmation: z.boolean(),
  confirmerType: z.string(),
  confirmerName: z.string(),
  confirmDate: z.string(),
  confirmerSignature: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const GeneralInformationSchema = z.object({
  id: z.number().optional(),
  codeNo: z.string(),
  groupName: z.string(),
  evaluationDate: z.string(),
  evaluatorName: z.string(),
  headOfHousehold: z.string(),
  disabledPerson: z.array(DisabledPersonSchema),
  informationProvider: z.array(InformationProviderSchema),
  address: z.array(AddressSchema),
  familyMembers: z.array(FamilyMemberSchema),
  otherInformationAboutDisabledPerson: z.array(
    OtherInformationAboutDisabledPersonSchema
  ),
  capitalRecord: z.array(CapitalRecordSchema),
  financialRecord: z.array(FinancialRecordSchema),
  externalSupport: z.array(ExternalSupportSchema),
  geoLocation: z.array(GeoLocationSchema),
  businessPlan: z.array(BusinessPlanSchema),
  familyLoss: z.array(FamilyLossSchema),
  confirmation: z.array(ConfirmationSchema),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const Form1DataSchema = z.object({
  codeNo: z.string(),
  groupName: z.string(),
  evaluationDate: z.string(),
  evaluatorName: z.string(),
  headOfHousehold: z.string(),
  informationProvider: InformationProviderSchema.optional(),
  address: AddressSchema,
  familyMembers: z.array(FamilyMemberSchema),
});

export const Form1DataExtendedSchema = z.object({
  codeNo: z.string(),
  groupName: z.string(),
  evaluationDate: z.string(),
  evaluatorName: z.string(),
  headOfHousehold: z.string(),
  informationProvider: InformationProviderSchema.optional(),
  address: AddressSchema,
});

export const Form2DataSchema = z.object({
  disabledPerson: DisabledPersonSchema,
  otherInformations: z
    .object({
      earningBeforeDisability: z.string().optional(),
      earningCurrently: z.string().optional(),
      futurePlan: z.string().optional(),
    })
    .optional(),
});

export const Form3DataSchema = z.object({
  businessPlan: BusinessPlanSchema,
  capitalRecord: z.array(CapitalRecordSchema),
  otherInformation: z.object({
    movement: z.string(),
    selfCare: z.string(),
    educationQualifications: z.string(),
    technologySkills: z.string().optional(),
    financialAccountingSkills: z.string().optional(),
    marketingSkills: z.string().optional(),
    experience: z.string().optional(),
    explainExperience: z.string().optional(),
    personality: z.string().optional(),
  }),
});

export const Form4DataSchema = z.object({
  otherInformation: z
    .object({
      mindObstacle: z.string().optional(),
      environment: z.string().optional(),
      identifiedFacilitiesImprove: z.string().optional(),
      planForImprovement: z.string().optional(),
    })
    .optional(),
  financialRecord: z.array(FinancialRecordSchema),
  assessedNeed: z
    .object({
      id: z.number().optional(),
      movingEquipment: z.string().optional(),
      alternativeToDailyActivities: z.string().optional(),
      homeModifications: z.string().optional(),
      ownershipOfLand: z.string(),
      typeOfHouse: z.string(),
      charactorOfStools: z.string(),
      drinkingWater: z.string(),
      durationForDrinkingWater: z.string().optional(),
      electricityFacility: z.string(),
      modificationInInstruments: z.string().optional(),
      trainingsSoftTechnicalSkills: z.string().optional(),
      helpNeededToBoostSelfConfidence: z.string().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
    })
    .optional(),
});

export const Form4DataExtendedSchema = z.object({
  otherInformation: z
    .object({
      mindObstacle: z.string().optional(),
      environment: z.string().optional(),
      identifiedFacilitiesImprove: z.string().optional(),
      planForImprovement: z.string().optional(),
    })
    .optional(),
  expenseRecord: z.array(
    z.object({
      incomeExpence: z.enum(["Income", "Expense"]),
      inExDescription: z.string(),
      amount: z.string(),
    })
  ),
  incomeRecord: z.array(
    z.object({
      incomeExpence: z.enum(["Income", "Expense"]),
      inExDescription: z.string(),
      amount: z.string(),
      monthOfYear: z.string(),
      who: z.string(),
    })
  ),
  assessedNeed: z
    .object({
      id: z.number().optional(),
      movingEquipment: z.string().optional(),
      alternativeToDailyActivities: z.string().optional(),
      homeModifications: z.string().optional(),
      ownershipOfLand: z.string(),
      typeOfHouse: z.string(),
      charactorOfStools: z.string(),
      drinkingWater: z.string(),
      durationForDrinkingWater: z.string().optional(),
      electricityFacility: z.string(),
      modificationInInstruments: z.string().optional(),
      trainingsSoftTechnicalSkills: z.string().optional(),
      helpNeededToBoostSelfConfidence: z.string().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
    })
    .optional(),
});

export const Form5DataSchema = z.object({
  externalSupport: z.array(ExternalSupportSchema),
  familyLoss: z.array(FamilyLossSchema),
  otherInformation: z
    .object({
      identifiedNeeds: z.string().optional(),
      notes: z.string().optional(),
      moderatorComment: z.string().optional(),
    })
    .optional(),
  geoLocation: GeoLocationSchema,
  confirmation: z.array(ConfirmationSchema),
  identifiedIssue: z.object({
    id: z.number().optional(),
    vulnerablePart: z.string(),
    explain: z.string(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
  }),
});

export const submitFormSchema = z.object({
  id: z.number().optional(),
  form1Data: Form1DataSchema,
  form2Data: Form2DataSchema,
  form3Data: Form3DataSchema.optional(),
  form4Data: Form4DataSchema.optional(),
  form5Data: Form5DataSchema.optional(),
});
