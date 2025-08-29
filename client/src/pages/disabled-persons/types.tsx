export interface DisabledPersonsResponse {
  id: number;
  codeNo: string;
  groupName: string;
  evaluationDate: string;
  evaluatorName: string;
  headOfHousehold: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum ConfirmerType {
  InformationProvider = "தகவல் வழங்குநர்",
  InformationCollector = "தகவல் சேகரித்தவர்",
  ProjectOfficer = "திட்ட உத்தியோகத்தர்",
}
