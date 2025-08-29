import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CapitalRecord, Form3Data } from "../types";

interface GeneralInformationStore {
  form3Data: Form3Data | null;
  setForm3Data: (data: Form3Data) => void;
  capitalRecord?: CapitalRecord;
  deleteCaitalRecord: (id: number) => void;
  selectCapitalInfo: (id: number) => void;
  addCapitalRecord: (data: CapitalRecord) => void;
  updateCapitalRecord: (data: CapitalRecord) => void;
  resetCapitalInfo: () => void;
  resetForm3: () => void;
}

export const useForm3Store = create(
  persist<GeneralInformationStore>(
    (set, get) => ({
      form3Data: null,
      capitalRecord: undefined,
      setForm3Data: (data) => {
        const { capitalRecord, ...rest } = data;
        const existingData = get().form3Data;
        set({
          form3Data: {
            ...rest,
            capitalRecord: [
              ...(capitalRecord
                ? capitalRecord
                : existingData?.capitalRecord ?? []),
            ],
          },
        });
      },
      resetForm3: () => {
        set({ form3Data: null, capitalRecord: undefined });
      },
      selectCapitalInfo: (id) => {
        const info = get().form3Data?.capitalRecord?.[id];
        if (info) {
          set({ capitalRecord: info });
        }
      },
      resetCapitalInfo: () => {
        set({ capitalRecord: undefined });
      },
      deleteCaitalRecord: (id) => {
        const existingFormData = get().form3Data;
        const existingCapitalRecord = get().form3Data?.capitalRecord?.filter(
          (_item, ind) => ind !== id
        );
        if (existingFormData && existingCapitalRecord) {
          set({
            form3Data: {
              ...existingFormData,
              capitalRecord: existingCapitalRecord,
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
              capitalRecord: [
                ...(existingInfo.capitalRecord || []),
                { ...data, id: (existingInfo.capitalRecord?.length || 0) + 1 },
              ],
            },
          });
        } else {
          set({
            form3Data: {
              capitalRecord: [{ ...data, id: 1 }],
              businessPlan: {
                proposedProject: "",
                conductPerson: "",
                expectedMonthlyIncome: 0,
              },
              otherInformation: {
                movement: "",
                selfCare: "",
                educationQualifications: "",
                technologySkills: undefined,
                financialAccountingSkills: undefined,
                marketingSkills: undefined,
                experience: undefined,
                explainExperience: undefined,
                personality: undefined,
              },
            },
          });
        }
      },
      updateCapitalRecord: (data) => {
        const currentForm = get().form3Data;
        const filteredInfo = get().form3Data?.capitalRecord?.filter(
          (item) => item.id !== data.id
        );
        if (currentForm && filteredInfo) {
          set({
            form3Data: {
              ...currentForm,
              capitalRecord: [...filteredInfo, data],
            },
          });
        }
      },
    }),
    {
      name: "form-3",
    }
  )
);
