import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Confirmation, ExternalSupport, Form5Data, FamilyLoss } from "../types";

interface GeneralInformationStore {
  form5Data: Form5Data | null;
  familyLoss?: FamilyLoss;
  externalSupport?: ExternalSupport;
  setForm5Data: (data: Form5Data) => void;
  addExternalSupport: (data: ExternalSupport) => void;
  updateExternalSupport: (data: ExternalSupport) => void;
  addConfirmation: (data: Confirmation) => void;
  addFamilyLoss: (data: FamilyLoss) => void;
  updateFamilyLoss: (data: FamilyLoss) => void;
  selectFamilyLoss: (id: number) => void;
  deleteFamilyLoss: (id: number) => void;
  deleteExternalSupport: (id: number) => void;
  selectExternalSupport: (id: number) => void;
  resetFamilyLoss: () => void;
  resetExternalSupport: () => void;
  resetForm5: () => void;
}

export const useForm5Store = create(
  persist<GeneralInformationStore>(
    (set, get) => ({
      form5Data: null,
      externalSupport: undefined,
      familyLoss: undefined,
      setForm5Data: (data) => {
        const existingInfo = get().form5Data;
        const { familyLoss, externalSupport, ...rest } = data;
        set({
          form5Data: {
            ...rest,
            familyLoss: [
              ...(familyLoss ? familyLoss : existingInfo?.familyLoss ?? []),
            ],
            externalSupport: [
              ...(externalSupport
                ? externalSupport
                : existingInfo?.externalSupport ?? []),
            ],
          },
        });
      },
      resetForm5: () => {
        set({
          form5Data: null,
          externalSupport: undefined,
          familyLoss: undefined,
        });
      },
      resetFamilyLoss: () => {
        set({ familyLoss: undefined });
      },
      selectExternalSupport: (id) => {
        const info = get().form5Data?.externalSupport?.[id];
        if (info) {
          set({ externalSupport: info });
        }
      },
      selectFamilyLoss: (id) => {
        const info = get().form5Data?.familyLoss?.[id];
        if (info) {
          set({ familyLoss: info });
        }
      },
      deleteExternalSupport: (id) => {
        const existingData = get().form5Data;
        const alteredExternalSupport = get().form5Data?.externalSupport?.filter(
          (_item, ind) => ind !== id
        );
        if (existingData && alteredExternalSupport) {
          set({
            form5Data: {
              ...existingData,
              externalSupport: alteredExternalSupport,
            },
          });
        }
      },
      deleteFamilyLoss: (id) => {
        const existingData = get().form5Data;
        const alteredFamilyLoss = get().form5Data?.familyLoss?.filter(
          (_item, ind) => ind !== id
        );
        if (existingData && alteredFamilyLoss) {
          set({
            form5Data: {
              ...existingData,
              familyLoss: alteredFamilyLoss,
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
              externalSupport: [
                ...(existingInfo.externalSupport || []),
                { ...data, id: (existingInfo.externalSupport?.length || 0) + 1 },
              ],
            },
          });
        } else {
          set({
            form5Data: {
              externalSupport: [{ ...data, id: 1 }],
              familyLoss: [],
              geoLocation: {
                name: "",
                lat: 0,
                lng: 0,
                locationTakenViaPhone: "",
              },
              confirmation: [],
              identifiedIssue: {
                vulnerablePart: "",
                explain: "",
              },
            },
          });
        }
      },

      addFamilyLoss: (data) => {
        const existingInfo = get().form5Data;
        if (existingInfo) {
          set({
            form5Data: {
              ...existingInfo,
              familyLoss: [
                ...(existingInfo.familyLoss || []),
                { ...data, id: (existingInfo.familyLoss?.length || 0) + 1 },
              ],
            },
          });
        } else {
          set({
            form5Data: {
              familyLoss: [{ ...data, id: 1 }],
              externalSupport: [],
              geoLocation: {
                name: "",
                lat: 0,
                lng: 0,
                locationTakenViaPhone: "",
              },
              confirmation: [],
              identifiedIssue: {
                vulnerablePart: "",
                explain: "",
              },
            },
          });
        }
      },
      updateFamilyLoss: (data) => {
        const currentForm = get().form5Data;
        const filteredInfo = get().form5Data?.familyLoss?.filter(
          (item) => item.id !== data.id
        );
        if (currentForm && filteredInfo) {
          set({
            form5Data: {
              ...currentForm,
              familyLoss: [...filteredInfo, data],
            },
          });
        }
      },
      updateExternalSupport: (data) => {
        const currentForm = get().form5Data;
        const filteredInfo = get().form5Data?.externalSupport?.filter(
          (item) => item.id !== data.id
        );
        if (currentForm && filteredInfo) {
          set({
            form5Data: {
              ...currentForm,
              externalSupport: [...filteredInfo, data],
            },
          });
        }
      },
      resetExternalSupport: () => {
        set({ externalSupport: undefined });
      },
      addConfirmation: (data) => {
        const existingInfo = get().form5Data;
        if (existingInfo) {
          set({
            form5Data: {
              ...existingInfo,
              confirmation: [
                ...(existingInfo.confirmation || []),
                { ...data, id: (existingInfo.confirmation.length || 0) + 1 },
              ],
            },
          });
        } else {
          set({
            form5Data: {
              externalSupport: [],
              familyLoss: [],
              geoLocation: {
                name: "",
                id: 1,
                lat: 0,
                lng: 0,
                locationTakenViaPhone: "",
              },
              confirmation: [{ ...data, id: 1 }],
              identifiedIssue: {
                vulnerablePart: "",
                explain: "",
                id: 1,
              },
            },
          });
        }
      },
    }),
    {
      name: "form-5",
    }
  )
);
