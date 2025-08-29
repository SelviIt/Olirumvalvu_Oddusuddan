import { z } from "zod";

export const IdentifiedIssueSchema = z.object({
  id: z.number().optional(),
  vulnerablePart: z.string(),
  explain: z.string(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const ToolsAreUsedSchema = z.object({
  id: z.number().optional(),
  toolName: z.string().optional(),
  notes: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const DisabilityInformationSchema = z.object({
  id: z.number().optional(),
  disabilityType: z.string(),
  explainTypeOfDisability: z.string().optional(),
  reasonOfDisability: z.string(),
  yearOfDisability: z.string().optional(),
  vulnerablePart: z.string().optional(),
  toolsAreUsed: z.array(ToolsAreUsedSchema).optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const DisabledPersonSchema = z.object({
  id: z.number().optional(),
  firstName: z.string(),
  lastName: z.string(),
  dob: z.union([z.date(), z.string()]),
  profileImage: z.string().optional(),
  nicNumber: z.string().optional(),
  civilStatus: z.string().optional(),
  phoneNumber: z.string().optional(),
  gender: z.string(),
  disabilityInformation: z.array(DisabilityInformationSchema).optional(),
  assessedNeed: z.array(IdentifiedIssueSchema).optional(),
  identifiedIssue: z.array(IdentifiedIssueSchema),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const InformationProviderSchema = z.object({
  id: z.number().optional(),
  providerName: z.string(),
  relationship: z.string(),
  gender: z.string().optional(),
  dob: z.union([z.date(), z.string()]),
  nicNumber: z.string().optional(),
  civilStatus: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const AddressSchema = z.object({
  id: z.number().optional(),
  district: z.string(),
  dsDivision: z.string(),
  gsDivision: z.string(),
  addressDescription: z.string().optional(),
  phoneNumber: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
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
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const BusinessPlanSchema = z.object({
  id: z.number().optional(),
  proposedProject: z.string(),
  conductPerson: z.string(),
  strengths: z.string().optional(),
  weaknesses: z.string().optional(),
  expectedMonthlyIncome: z.number(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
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
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const CapitalRecordSchema = z.object({
  id: z.number().optional(),
  capitalMainType: z.string(),
  capitalType: z.string(),
  capitalDetails: z.string(),
  capitalCount: z.string(),
  notes: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const FinancialRecordSchema = z.object({
  id: z.number().optional(),
  incomeExpence: z.string(),
  inExDescription: z.string(),
  amount: z.string(),
  monthOfYear: z.string().optional(),
  who: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const ExternalSupportSchema = z.object({
  id: z.number().optional(),
  organizationType: z.string(),
  organizationName: z.string(),
  typeOfAssistance: z.string(),
  itemDescription: z.string().optional(),
  dateReceived: z.union([z.date(), z.string()]).optional(),
  notes: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const GeoLocationSchema = z.object({
  id: z.number().optional(),
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  locationTakenViaPhone: z.string(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const FamilyLossSchema = z.object({
  id: z.number().optional(),
  typeOfLoss: z.string(),
  detailOfLoss: z.string(),
  amountDescription: z.string().optional(),
  incidentDate: z.union([z.date(), z.string()]),
  reasonForLoss: z.string(),
  notes: z.string().optional(),
  receivedCompensation: z.string(),
  compensationDetails: z.string().optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const ConfirmationSchema = z.object({
  id: z.number().optional(),
  hasconfirmation: z.boolean(),
  confirmerType: z.string(),
  confirmerName: z.string(),
  confirmDate: z.union([z.date(), z.string()]),
  confirmerSignature: z.string(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export const GeneralInformationSchema = z.object({
  id: z.number().optional(),
  codeNo: z.string(),
  groupName: z.string(),
  evaluationDate: z.string(),
  evaluatorName: z.string(),
  headOfHousehold: z.string(),
  disabledPerson: z.array(DisabledPersonSchema),
  informationProvider: InformationProviderSchema,
  address: AddressSchema,
  familyMembers: z.array(FamilyMemberSchema),
  otherInformationAboutDisabledPerson: z.array(OtherInformationAboutDisabledPersonSchema),
  capitalRecord: z.array(CapitalRecordSchema),
  financialRecord: z.array(FinancialRecordSchema),
  externalSupport: z.array(ExternalSupportSchema),
  geoLocation: z.array(GeoLocationSchema),
  businessPlan: z.array(BusinessPlanSchema),
  familyLoss: z.array(FamilyLossSchema),
  confirmation: z.array(ConfirmationSchema),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

export default GeneralInformationSchema
