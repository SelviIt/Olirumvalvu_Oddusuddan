import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export interface BaseRow {
  id: string;
}

export interface CustomTableProps<T extends BaseRow> {
  endpoint: string;
  tableHeader?: string;
  columns: CustomTableColumn[];
  addItemPath?: string;
  refetch?: boolean;
  renderCell: (
    item: T,
    columnKey: React.Key
  ) => JSX.Element | string | number | null;
  rowPadding?: boolean;
  filters?: FilterOption[];
}

export enum ColumnAlign {
  Left = "text-left",
  Center = "text-center",
  Right = "text-right",
}

export interface CustomTableColumn {
  name: string;
  uid: string;
  sortable?: boolean;
  align?: ColumnAlign;
}

export interface FilterOption {
  type: "text" | "select";
  key: string;
  label?: string;
  options?: OptionType[];
}

export interface OptionType {
  label: string;
  value: string | number;
}

export interface User {
  id: number;
  userId: string;
  userName: string;
  password: string;
  roleName: "SuperAdmin" | "Admin" | "OfficeAdmin";
  isActive: boolean;
}

export interface Dropdown {
  id: number;
  itemName: string;
  itemType: string;
  filterType: string;
  isActive: boolean;
}

export interface GeneralInformationFormData {
  id?: number;
  codeNo: string;
  groupName: string;
  evaluationDate: Date | string;
  evaluatorName: string;
  headOfHousehold: string;
  disabledPerson: DisabledPerson;
  informationProvider?: InformationProvider;
  address: Address;
  familyMembers: FamilyMember[];
  otherInformationAboutDisabledPerson: OtherInformationAboutDisabledPerson;
  capitalRecord: CapitalRecord[];
  financialRecord: FinancialRecord[];
  externalSupport: ExternalSupport[];
  geoLocation: GeoLocation;
  businessPlan: BusinessPlan[];
  familyLoss: FamilyLoss[];
  confirmation: Confirmation[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface Form1Data {
  codeNo: string;
  groupName: string;
  evaluationDate: Date | string;
  evaluatorName: string;
  headOfHousehold: string;
  informationProvider?: InformationProvider;
  address: Address;
  familyMembers: FamilyMember[];
}

export interface Form1DataExtended {
  codeNo: string;
  groupName: string;
  evaluationDate: Date | string;
  evaluatorName: string;
  headOfHousehold: string;
  informationProvider?: InformationProvider;
  address: Address;
}

export interface Form2Data {
  disabledPerson: DisabledPerson;
  otherInformations?: {
    earningBeforeDisability?: string;
    earningCurrently?: string;
    futurePlan?: string;
  };
}

export interface Form3Data {
  businessPlan: BusinessPlan;
  capitalRecord?: CapitalRecord[];
  otherInformation: {
    movement: string;
    selfCare: string;
    educationQualifications: string;
    technologySkills?: string;
    financialAccountingSkills?: string;
    marketingSkills?: string;
    experience?: string;
    explainExperience?: string;
    personality?: string;
  };
}

export interface Form4Data {
  otherInformation?: {
    mindObstacle?: string;
    environment?: string;
    identifiedFacilitiesImprove?: string;
    planForImprovement?: string;
  };
  financialRecord: FinancialRecord[];
  assessedNeed?: AssessedNeed;
}

export interface Form4DataExtended {
  otherInformation?: {
    mindObstacle?: string;
    environment?: string;
    identifiedFacilitiesImprove?: string;
    planForImprovement?: string;
  };
  expenseRecord: ExpenseRecord[];
  incomeRecord: IncomeRecord[];
  assessedNeed?: AssessedNeed;
}

interface IncomeRecord {
  incomeExpence: "Income" | "Expense";
  inExDescription: string;
  amount: string;
  monthOfYear: string;
  who: string;
}

interface ExpenseRecord {
  incomeExpence: "Income" | "Expense";
  inExDescription: string;
  amount: string;
}

export interface Form5Data {
  externalSupport?: ExternalSupport[];
  familyLoss?: FamilyLoss[];
  otherInformation?: {
    identifiedNeeds?: string;
    notes?: string;
    moderatorComment?: string;
  };
  geoLocation: GeoLocation;
  confirmation: Confirmation[];
  identifiedIssue: IdentifiedIssue;
}

export interface GeneralInformation {
  id?: number;
  codeNo: string;
  groupName: string;
  evaluationDate: Date | string;
  evaluatorName: string;
  headOfHousehold: string;
  disabledPerson: DisabledPerson[];
  informationProvider: InformationProvider[];
  address: Address[];
  familyMembers: FamilyMember[];
  otherInformationAboutDisabledPerson: OtherInformationAboutDisabledPerson[];
  capitalRecord: CapitalRecord[];
  financialRecord: FinancialRecord[];
  externalSupport: ExternalSupport[];
  geoLocation: GeoLocation[];
  businessPlan: BusinessPlan[];
  familyLoss: FamilyLoss[];
  confirmation: Confirmation[];
  isActive: boolean;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface DisabledPerson {
  id?: number;
  firstName: string;
  lastName: string;
  dob?: Date | string;
  profileImage?: string;
  nicNumber?: string;
  civilStatus?: string;
  phoneNumber?: string;
  gender: string;
  disabilityInformation?: DisabilityInformation[];
  assessedNeed?: AssessedNeed;
  identifiedIssue: IdentifiedIssue[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface InformationProvider {
  id?: number;
  providerName: string;
  relationship: string;
  gender?: string;
  dob: Date | string;
  nicNumber?: string;
  civilStatus?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface Address {
  id?: number;
  district: string;
  dsDivision: string;
  gsDivision: string;
  addressDescription?: string;
  phoneNumber?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface FamilyMember {
  id?: number;
  firstName?: string;
  lastName: string;
  relationship: string;
  gender: string;
  dob?: Date | string;
  profession?: string;
  civilStatus?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface DisabilityInformation {
  id?: number;
  disabilityType: string;
  explainTypeOfDisability?: string;
  reasonOfDisability: string;
  yearOfDisability: string;
  vulnerablePart: string;
  toolsAreUsed?: ToolsAreUsed;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface ToolsAreUsed {
  id?: number;
  toolName?: string[];
  notes?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface BusinessPlan {
  id?: number;
  proposedProject: string;
  conductPerson: string;
  strengths?: string;
  weaknesses?: string;
  expectedMonthlyIncome: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface OtherInformationAboutDisabledPerson {
  id?: number;
  movement: string;
  selfCare: string;
  educationQualifications: string;
  technologySkills?: string;
  financialAccountingSkills?: string;
  marketingSkills?: string;
  experience?: string;
  explainExperience?: string;
  personality?: string;
  mindObstacle?: string;
  environment?: string;
  identifiedFacilitiesImprove?: string;
  planForImprovement?: string;
  identifiedNeeds?: string;
  notes?: string;
  moderatorComment?: string;
  earningBeforeDisability?: string;
  earningCurrently?: string;
  futurePlan?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface CapitalRecord {
  id?: number;
  capitalMainType: string;
  capitalType: string;
  capitalDetails: string;
  capitalCount: string;
  notes?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface FinancialRecord {
  id?: number;
  incomeExpence: string;
  inExDescription: string;
  amount: string;
  monthOfYear?: string;
  who?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface AssessedNeed {
  id?: number;
  movingEquipment?: string;
  alternativeToDailyActivities?: string;
  homeModifications?: string;
  ownershipOfLand: string;
  typeOfHouse: string;
  charactorOfStools: string;
  drinkingWater: string;
  durationForDrinkingWater?: string;
  electricityFacility: string;
  modificationInInstruments?: string;
  trainingsSoftTechnicalSkills?: string;
  helpNeededToBoostSelfConfidence?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface ExternalSupport {
  id?: number;
  organizationType: string;
  organizationName: string;
  typeOfAssistance: string;
  itemDescription?: string;
  dateReceived?: Date | string;
  notes?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface GeoLocation {
  id?: number;
  name: string;
  lat: number;
  lng: number;
  locationTakenViaPhone: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface FamilyLoss {
  id?: number;
  typeOfLoss: string;
  detailOfLoss: string;
  amountDescription?: string;
  incidentDate: Date | string;
  reasonForLoss: string;
  notes?: string;
  receivedCompensation: string;
  compensationDetails?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface Confirmation {
  id?: number;
  hasconfirmation: boolean;
  confirmerType: string;
  confirmerName: string;
  confirmDate: Date | string;
  confirmerSignature: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

interface IdentifiedIssue {
  id?: number;
  vulnerablePart: string;
  explain: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
