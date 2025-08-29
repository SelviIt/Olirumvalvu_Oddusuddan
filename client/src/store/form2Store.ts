import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DisabilityInformation, Form2Data } from "../types";

interface GeneralInformationStore {
  form2Data: Form2Data | null;
  disabilityInformation?: DisabilityInformation;
  setForm2Data: (data: Form2Data) => void;
  selectDisableInformation: (id: number) => void;
  deleteDisableInformation: (id: number) => void;
  resetDisableInformation: () => void;
  addDisabilityInformation: (data: DisabilityInformation) => void;
  updateDisabilityInformation: (data: DisabilityInformation) => void;
  resetForm2: () => void;
}

export const useForm2Store = create(
  persist<GeneralInformationStore>(
    (set, get) => ({
      form2Data: null,
      disabilityInformation: undefined,
      setForm2Data: (data) => {
        const existingInfo = get().form2Data;
        const { disabledPerson, ...rest } = data;
        set({
          form2Data: {
            ...rest,
            disabledPerson: {
              ...data.disabledPerson,
              disabilityInformation: [
                ...(disabledPerson.disabilityInformation
                  ? disabledPerson.disabilityInformation
                  : existingInfo?.disabledPerson.disabilityInformation ?? []),
              ],
            },
          },
        });
      },
      resetForm2: () => {
        set({ form2Data: null, disabilityInformation: undefined });
      },
      selectDisableInformation: (id) => {
        const info =
          get().form2Data?.disabledPerson?.disabilityInformation?.[id];
        if (info) {
          set({ disabilityInformation: info });
        }
      },
      resetDisableInformation: () => {
        set({ disabilityInformation: undefined });
      },
      deleteDisableInformation: (id) => {
        const existingData = get().form2Data;
        const alteredDisablrInformation =
          get().form2Data?.disabledPerson?.disabilityInformation?.filter(
            (_item, ind) => ind !== id
          );
        if (existingData && alteredDisablrInformation) {
          set({
            form2Data: {
              ...existingData,
              disabledPerson: {
                ...existingData.disabledPerson,
                disabilityInformation: alteredDisablrInformation,
              },
            },
          });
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
                  {
                    ...data,
                    id:
                      (existingInfo.disabledPerson.disabilityInformation
                        ?.length || 0) + 1,
                  },
                ],
              },
            },
          });
        } else {
          set({
            form2Data: {
              disabledPerson: {
                dob: "",
                firstName: "",
                gender: "",
                disabilityInformation: [{ ...data, id: 1 }],
                civilStatus: "",
                lastName: "",
                nicNumber: "",
                phoneNumber: "",
                profileImage: "",
                identifiedIssue: [],
              },
              otherInformations: {},
            },
          });
        }
      },
      updateDisabilityInformation: (data) => {
        const currentForm = get().form2Data;
        const filteredInfo =
          get().form2Data?.disabledPerson.disabilityInformation?.filter(
            (item) => item.id !== data.id
          );
        if (currentForm && filteredInfo) {
          set({
            form2Data: {
              ...currentForm,
              disabledPerson: {
                ...currentForm.disabledPerson,
                disabilityInformation: [...filteredInfo, data],
              },
            },
          });
        }
      },
    }),
    {
      name: "form-2",
    }
  )
);
