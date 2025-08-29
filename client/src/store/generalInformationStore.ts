import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CapitalRecord,
  Confirmation,
  DisabilityInformation,
  ExternalSupport,
  FamilyLoss,
  FamilyMember,
  FinancialRecord,
  Form1Data,
  Form2Data,
  Form3Data,
  Form4Data,
  Form5Data,
  GeneralInformationFormData,
} from "../types";

interface GeneralInformationStore {
  generalInformation: GeneralInformationFormData | null;
  form1Data: Form1Data | null;
  form2Data: Form2Data | null;
  form3Data: Form3Data | null;
  form4Data: Form4Data | null;
  form5Data: Form5Data | null;
  setForm1Data: (data: Form1Data) => void;
  setForm2Data: (data: Form2Data) => void;
  setForm3Data: (data: Form3Data) => void;
  setForm4Data: (data: Form4Data) => void;
  setForm5Data: (data: Form5Data) => void;
  setGeneralInformation: (data: GeneralInformationFormData) => void;
  resetGeneralInformation: () => void;
  addFamilyMember: (data: FamilyMember) => void;
  updateFamilyMember: (data: FamilyMember) => void;
  addDisabilityInformation: (data: DisabilityInformation) => void;
  addCapitalRecord: (data: CapitalRecord) => void;
  addFinancialRecord: (data: FinancialRecord) => void;
  addExternalSupport: (data: ExternalSupport) => void;
  addFamilyLoss: (data: FamilyLoss) => void;
  addConfirmation: (data: Confirmation) => void;
}

export const useGeneralInformationStore = create(
  persist<GeneralInformationStore>(
    (set, get) => ({
      generalInformation: null,
      form1Data: null,
      form2Data: null,
      form3Data: null,
      form4Data: null,
      form5Data: null,

      setForm1Data: (data) => {
        set({
          form1Data: data,
        });
      },
      setForm2Data: (data) => {
        set({
          form2Data: data,
        });
      },
      setForm3Data: (data) => {
        set({
          form3Data: data,
        });
      },
      setForm4Data: (data) => {
        set({
          form4Data: data,
        });
      },
      setForm5Data: (data) => {
        set({
          form5Data: data,
        });
      },

      setGeneralInformation: () => {
        const {
          form1Data,
          form2Data,
          form3Data,
          form4Data,
          form5Data,
          generalInformation,
        } = get();

        const newGeneralInformation: GeneralInformationFormData = {
          ...generalInformation,
          codeNo: form1Data?.codeNo || "",
          groupName: form1Data?.groupName || "",
          evaluationDate: form1Data?.evaluationDate || "",
          evaluatorName: form1Data?.evaluatorName || "",
          headOfHousehold: form1Data?.headOfHousehold || "",
          disabledPerson: form2Data?.disabledPerson || {},
          informationProvider: form1Data?.informationProvider || undefined,
          address: form1Data?.address,
          familyMembers: form1Data?.familyMembers || [],
          otherInformationAboutDisabledPerson: {
            ...form2Data?.otherInformations,
            ...form3Data?.otherInformation,
            ...form4Data?.otherInformation,
            ...form5Data?.otherInformation,
          },
          geoLocation: form5Data?.geoLocation,
          capitalRecord: form3Data?.capitalRecord || [],
          financialRecord: form4Data?.financialRecord || [],
          externalSupport: form5Data?.externalSupport || [],
          businessPlan: form3Data?.businessPlan || [],
          confirmation: form5Data?.confirmation || [],
          familyLoss: form5Data?.familyLoss || [],
        };

        set({ generalInformation: newGeneralInformation });
      },

      resetGeneralInformation: () => set({ generalInformation: null }),

      addFamilyMember: (data) => {
        const existingInfo = get().form1Data;
        if (existingInfo) {
          set({
            form1Data: {
              ...existingInfo,
              familyMembers: [...(existingInfo.familyMembers || []), data],
            },
          });
        }else{
          set({
            form1Data: {
              familyMembers: [data],
              codeNo: "",
              groupName: "",
              evaluationDate: "",
              evaluatorName: "",
              headOfHousehold: "",
              address: {
                district: "",
                dsDivision: "",
                gsDivision: ""
              }
            },
          });
        }
      },
      updateFamilyMember:( data)=>{
        
        const currentForm = get().form1Data;
        if(currentForm){
          set({
            form1Data:{
              ...currentForm,
              familyMembers: [...(currentForm?.familyMembers || []), data],
            }
          })
        }
      },
      addDisabilityInformation: (data) => {
        const existingInfo = get().form2Data;
        if (existingInfo) {
          set({
            form2Data: {
              ...existingInfo,
              disabledPerson: {
                ...existingInfo.disabledPerson,
                disabilityInformation: [
                  ...(existingInfo.disabledPerson.disabilityInformation || []),
                  data,
                ],
              },
            },
          });
        }
      },

      addCapitalRecord: (data) => {
        const existingInfo = get().form3Data;
        if (existingInfo) {
          set({
            form3Data: {
              ...existingInfo,
              capitalRecord: [...(existingInfo.capitalRecord || []), data],
            },
          });
        }
      },

      addFinancialRecord: (data) => {
        const existingInfo = get().form4Data;
        if (existingInfo) {
          set({
            form4Data: {
              ...existingInfo,
              financialRecord: [...(existingInfo.financialRecord || []), data],
            },
          });
        }
      },

      addExternalSupport: (data) => {
        const existingInfo = get().form5Data;
        if (existingInfo) {
          set({
            form5Data: {
              ...existingInfo,
              externalSupport: [...(existingInfo.externalSupport || []), data],
            },
          });
        }
      },

      addFamilyLoss: (data) => {
        const existingInfo = get().generalInformation;
        if (existingInfo) {
          set({
            generalInformation: {
              ...existingInfo,
              familyLoss: [...(existingInfo.familyLoss || []), data],
            },
          });
        }
      },

      addConfirmation: (data) => {
        const existingInfo = get().form5Data;
        if (existingInfo) {
          set({
            form5Data: {
              ...existingInfo,
              confirmation: [...(existingInfo.confirmation || []), data],
            },
          });
        }
      },
    }),
    {
      name: "general-information", // Local storage key
    }
  )
);
