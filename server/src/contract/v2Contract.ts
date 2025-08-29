import { z } from "zod";

export const DisabledPersonSchema = z.object({
  id: z.number().optional(),
  firstName: z.string(),
  lastName: z.string(),
  dob: z.union([z.string(), z.date()]),
  profileImage: z.string().optional(),
  nicNumber: z.string(),
  civilStatus: z.string(),
  phoneNumber: z.string(),
  gender: z.string(),
  disabilityInformation: z.array(
    z.object({
      id: z.number().optional(),
      disabilityType: z.string(),
      explainTypeOfDisability: z.string(),
      reasonOfDisability: z.string(),
      yearOfDisability: z.string(),
      vulnerablePart: z.string(),
      toolsAreUsed: z.object({
        id: z.number().optional(),
        toolName: z.string(),
        notes: z.string(),
        createdAt: z.union([z.string(), z.date()]).optional(),
        updatedAt: z.union([z.string(), z.date()]).optional(),
      }).optional(),
      createdAt: z.union([z.string(), z.date()]).optional(),
      updatedAt: z.union([z.string(), z.date()]).optional(),
    })
  ),
  assessedNeed: z.object({
    id: z.number().optional(),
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
    createdAt: z.union([z.string(), z.date()]).optional(),
    updatedAt: z.union([z.string(), z.date()]).optional(),
  }),
  identifiedIssue: z.array(
    z.object({
      id: z.number().optional(),
      vulnerablePart: z.string(),
      explain: z.string(),
      createdAt: z.union([z.string(), z.date()]).optional(),
      updatedAt: z.union([z.string(), z.date()]).optional(),
    })
  ).optional(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const InformationProviderSchema = z.object({
  id: z.number().optional(),
  providerName: z.string(),
  relationship: z.string(),
  gender: z.string(),
  dob: z.union([z.string(), z.date()]),
  nicNumber: z.string(),
  civilStatus: z.string(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const AddressSchema = z.object({
  id: z.number().optional(),
  district: z.string(),
  dsDivision: z.string(),
  gsDivision: z.string(),
  addressDescription: z.string(),
  phoneNumber: z.string().optional(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const FamilyMemberSchema = z.object({
  id: z.number().optional(),
  firstName: z.string(),
  lastName: z.string(),
  relationship: z.string(),
  gender: z.string(),
  dob: z.union([z.string(), z.date()]),
  profession: z.string(),
  civilStatus: z.string().optional(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const BusinessPlanSchema = z.object({
  id: z.number().optional(),
  proposedProject: z.string(),
  conductPerson: z.string(),
  strengths: z.string(),
  weaknesses: z.string(),
  expectedMonthlyIncome: z.number(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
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
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const CapitalRecordSchema = z.object({
  id: z.number().optional(),
  capitalMainType: z.string(),
  capitalType: z.string(),
  capitalDetails: z.string(),
  capitalCount: z.string(),
  notes: z.string(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const FinancialRecordSchema = z.object({
  id: z.number().optional(),
  incomeExpence: z.string(),
  inExDescription: z.string(),
  amount: z.string(),
  monthOfYear: z.string().optional(),
  who: z.string().optional(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const ExternalSupportSchema = z.object({
  id: z.number().optional(),
  organizationType: z.string(),
  organizationName: z.string(),
  typeOfAssistance: z.string(),
  itemDescription: z.string(),
  dateReceived: z.union([z.string(), z.date()]),
  notes: z.string(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const GeoLocationSchema = z.object({
  id: z.number().optional(),
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  locationTakenViaPhone: z.string(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const FamilyLossSchema = z.object({
  id: z.number().optional(),
  typeOfLoss: z.string(),
  detailOfLoss: z.string(),
  amountDescription: z.string(),
  incidentDate: z.union([z.string(), z.date()]),
  reasonForLoss: z.string(),
  notes: z.string(),
  receivedCompensation: z.string(),
  compensationDetails: z.string(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const ConfirmationSchema = z.object({
  id: z.number().optional(),
  hasconfirmation: z.boolean(),
  confirmerType: z.string(),
  confirmerName: z.string(),
  confirmDate: z.union([z.string(), z.date()]),
  confirmerSignature: z.string(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export const GeneralInformationSchema = z.object({
  id: z.number().optional(),
  codeNo: z.string(),
  groupName: z.string(),
  evaluationDate: z.union([z.string(), z.date()]),
  evaluatorName: z.string(),
  headOfHousehold: z.string(),
  disabledPerson: z.array(DisabledPersonSchema),
  informationProvider: z.array(InformationProviderSchema),
  address: z.array(AddressSchema),
  familyMembers: z.array(FamilyMemberSchema),
  otherInformationAboutDisabledPerson: z.array(OtherInformationAboutDisabledPersonSchema),
  capitalRecord: z.array(CapitalRecordSchema),
  financialRecord: z.array(FinancialRecordSchema),
  externalSupport: z.array(ExternalSupportSchema),
  geoLocation: z.array(GeoLocationSchema),
  businessPlan: z.array(BusinessPlanSchema),
  familyLoss: z.array(FamilyLossSchema),
  confirmation: z.array(ConfirmationSchema),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});


export const Form1DataSchema = z.object({
    codeNo: z.string(),
    groupName: z.string(),
    evaluationDate: z.string(),
    evaluatorName: z.string(),
    headOfHousehold: z.string(),
    informationProvider: InformationProviderSchema,
    address: AddressSchema,
    familyMembers: z.array(FamilyMemberSchema),
  });
  
  export const Form1DataExtendedSchema = z.object({
    codeNo: z.string(),
    groupName: z.string(),
    evaluationDate: z.union([z.string(), z.date()]),
    evaluatorName: z.string(),
    headOfHousehold: z.string(),
    informationProvider: InformationProviderSchema,
    address: AddressSchema,
  });
  
  export const Form2DataSchema = z.object({
    disabledPerson: DisabledPersonSchema,
    otherInformations: z
      .object({
        earningBeforeDisability: z.string(),
        earningCurrently: z.string(),
        futurePlan: z.string(),
      })
  ,
  });
  
  export const Form3DataSchema = z.object({
    businessPlan: BusinessPlanSchema,
    capitalRecord: z.array(CapitalRecordSchema),
    otherInformation: z.object({
      movement: z.string(),
      selfCare: z.string(),
      educationQualifications: z.string(),
      technologySkills: z.string(),
      financialAccountingSkills: z.string(),
      marketingSkills: z.string(),
      experience: z.string(),
      explainExperience: z.string(),
      personality: z.string(),
    }),
  });
  
  export const Form4DataSchema = z.object({
    otherInformation: z
      .object({
        mindObstacle: z.string(),
        environment: z.string(),
        identifiedFacilitiesImprove: z.string(),
        planForImprovement: z.string(),
      }),
    financialRecord: z.array(FinancialRecordSchema),
    assessedNeed: z.object({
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
        createdAt: z.union([z.string(), z.date()]).optional(),
        updatedAt: z.union([z.string(), z.date()]).optional(),
      }).optional(),
  });
  
  export const Form4DataExtendedSchema = z.object({
    otherInformation: z
      .object({
        mindObstacle: z.string(),
        environment: z.string(),
        identifiedFacilitiesImprove: z.string(),
        planForImprovement: z.string(),
      })
      ,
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
    assessedNeed: z.object({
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
        createdAt: z.union([z.string(), z.date()]).optional(),
        updatedAt: z.union([z.string(), z.date()]).optional(),
      }).optional(),
  });
  
  export const Form5DataSchema = z.object({
    externalSupport: z.array(ExternalSupportSchema),
    familyLoss: z.array(FamilyLossSchema),
    otherInformation: z
      .object({
        identifiedNeeds: z.string(),
        notes: z.string(),
        moderatorComment: z.string(),
      }),
    geoLocation: GeoLocationSchema,
    confirmation: z.array(ConfirmationSchema),
    identifiedIssue: z.object({
      id: z.number().optional(),
      vulnerablePart: z.string(),
      explain: z.string(),
      createdAt: z.union([z.string(), z.date()]).optional(),
      updatedAt: z.union([z.string(), z.date()]).optional(),
    }),
  })
  export const submitFormSchema = z.object({
    form1Data: Form1DataSchema,
    form2Data: Form2DataSchema,
    form3Data: Form3DataSchema,
    form4Data: Form4DataSchema,
    form5Data: Form5DataSchema
  })