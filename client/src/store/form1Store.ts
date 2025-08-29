import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FamilyMember, Form1Data } from "../types";

interface GeneralInformationStore {
  form1Data: Form1Data | null;
  familyMember?: FamilyMember;
  setForm1Data: (data: Form1Data) => void;
  addFamilyMember: (data: FamilyMember) => void;
  updateFamilyMember: (data: FamilyMember) => void;
  deleteFamilyMember: (id: number) => void;
  selectFamilyMember: (id: number) => void;
  resetFamilyMember: () => void;
  resetForm1: () => void;
}

export const useForm1Store = create(
  persist<GeneralInformationStore>(
    (set, get) => ({
      form1Data: null,
      familyMember: {} as FamilyMember,
      setForm1Data: (data) => {
        const existingData = get().form1Data;
        const { familyMembers, ...rest } = data;
        set({
          form1Data: {
            ...rest,
            familyMembers: [
              ...(familyMembers
                ? familyMembers
                : existingData?.familyMembers ?? []),
            ],
          },
        });
      },
      resetForm1: () => {
        set({ form1Data: null, familyMember: {} as FamilyMember });
      },
      addFamilyMember: (data) => {
        const existingInfo = get().form1Data;
        if (existingInfo) {
          set({
            form1Data: {
              ...existingInfo,
              familyMembers: [
                ...(existingInfo.familyMembers || []),
                { ...data, id: existingInfo.familyMembers.length + 1 },
              ],
            },
          });
        } else {
          set({
            form1Data: {
              familyMembers: [{ ...data, id: 1 }],
              codeNo: "",
              groupName: "",
              evaluationDate: "",
              evaluatorName: "",
              headOfHousehold: "",
              address: {
                district: "",
                dsDivision: "",
                gsDivision: "",
              },
            },
          });
        }
      },
      deleteFamilyMember: (id) => {
        const existingFormData = get().form1Data;
        const existingFamilyMember = get().form1Data?.familyMembers.filter(
          (_item, ind) => ind !== id
        );
        if (existingFormData && existingFamilyMember) {
          set({
            form1Data: {
              ...existingFormData,
              familyMembers: existingFamilyMember,
            },
          });
        }
      },
      updateFamilyMember: (data) => {
        const currentForm = get().form1Data;
        const removedFamilyMember = get().form1Data?.familyMembers.filter(
          (item) => item.id !== data.id
        );
        if (currentForm && removedFamilyMember) {
          set({
            form1Data: {
              ...currentForm,
              familyMembers: [...removedFamilyMember, data],
            },
          });
        }
      },
      selectFamilyMember: (id) => {
        const member = get().form1Data?.familyMembers[id];
        if (member) {
          set({ familyMember: member });
        }
      },
      resetFamilyMember: () => {
        set({ familyMember: {} as FamilyMember });
      },
    }),
    {
      name: "form-1",
    }
  )
);
