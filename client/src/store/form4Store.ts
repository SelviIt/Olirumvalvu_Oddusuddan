import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FinancialRecord, Form4Data } from "../types";

interface GeneralInformationStore {
  form4Data: Form4Data | null;
  setForm4Data: (data: Form4Data) => void;
  addFinancialRecord: (data: FinancialRecord) => void;
  resetForm4: () => void;
}

export const useForm4Store = create(
  persist<GeneralInformationStore>(
    (set, get) => ({
      form4Data: null,
      setForm4Data: (data) => {
        set({
          form4Data: data,
        });
      },
      resetForm4: () => {
        set({ form4Data: null });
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
    }),
    {
      name: "form-4",
    }
  )
);
