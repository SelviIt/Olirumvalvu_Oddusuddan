import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Form1Data,
  Form2Data,
  Form3Data,
  Form4Data,
  Form5Data,
} from "../types";
import axios from "axios";
import apiClient from "../api/apiClient";
import toast from "react-hot-toast";

interface SummaryForm {
  id?: number;
  form1Data: Form1Data;
  form2Data: Form2Data;
  form3Data?: Form3Data;
  form4Data?: Form4Data;
  form5Data?: Form5Data;
}

interface GeneralInformationStore {
  id?: number;
  summaryForm: SummaryForm | undefined;
  setId: (id: number) => void;
  resetId: () => void;
  setSummaryForm: (data: SummaryForm) => void;
  submitSummaryForm: (data: SummaryForm, token: string) => void;
  updateSummaryForm: (data: SummaryForm, token: string) => void;
  resetSummaryForm: () => void;
  selectSummaryForm: (id: number) => void;
}

export const useSubmitForm = create(
  persist<GeneralInformationStore>(
    (set) => ({
      summaryForm: undefined,
      id: undefined,
      setId: (id) => {
        set({ id });
      },
      resetId: () => {
        set({ id: undefined });
      },
      setSummaryForm: (data) => {
        set({ summaryForm: data });
      },
      submitSummaryForm: async (data, token) => {
        const response = await apiClient
          .post(
            `http://localhost:8000/api/submit-form`,
            {
              data,
            },
            {
              headers: {
                authorization: `Bearer ${token}`,
              },
            }
          )
          .then(() => {
            toast.success("Data submitted successfully");
            setTimeout(() => {
              window.location.href = "/disabled-persons";
            }, 1000);
          })
          .catch(() => {
            toast.error("Error creating data.");
          });
        console.log(response);
      },
      updateSummaryForm: async (data, token) => {
        const response = await axios
          .put(`http://localhost:8000/api/submit-form`, data, {
            headers: {
              authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            toast.success("Data submitted successfully");
            setTimeout(() => {
              window.location.href = "/disabled-persons";
            }, 1000);
          })
          .catch(() => {
            toast.error("Error updating data.");
          });
        console.log(response);
      },
      resetSummaryForm: () => {
        set({ summaryForm: undefined });
      },
      selectSummaryForm: async (id) => {
        const response = await axios.get(
          `http://localhost:8000/summary-form?id=${id}`
        );
        set({ summaryForm: response.data });
      },
    }),
    {
      name: "submit-form",
    }
  )
);
