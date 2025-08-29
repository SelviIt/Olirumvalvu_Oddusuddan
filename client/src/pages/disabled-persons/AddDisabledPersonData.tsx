import React, { useEffect, useState } from "react";
import PageWrapper from "../../components/PageWrapper";
import Stepper from "../../components/Stepper";
import { Form1 } from "./components/Form1";
import { Form2 } from "./components/Form2";
import { Form3 } from "./components/Form3";
import { Form4 } from "./components/Form4";
import { Form5 } from "./components/Form5";
import { useForm2Store } from "../../store/form2Store";
import { useForm1Store } from "../../store/form1Store";
import { useForm3Store } from "../../store/form3Strore";
import { useForm4Store } from "../../store/form4Store";
import { useForm5Store } from "../../store/form5Store";
import { useSubmitForm } from "../../store/submitFormStore";
import { useAuthStore } from "../../store/authStore";
import toast from "react-hot-toast";

const AddDisabledPersonData: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [hasFormFilled, setHasFormFilled] = useState(false);
  const form1Data = useForm1Store((state) => state.form1Data);
  const form2Data = useForm2Store((state) => state.form2Data);
  const form3Data = useForm3Store((state) => state.form3Data);
  const form4Data = useForm4Store((state) => state.form4Data);
  const form5Data = useForm5Store((state) => state.form5Data);

  const resetForm1Data = useForm1Store((state) => state.resetForm1);
  const resetForm2Data = useForm2Store((state) => state.resetForm2);
  const resetForm3Data = useForm3Store((state) => state.resetForm3);
  const resetForm4Data = useForm4Store((state) => state.resetForm4);
  const resetForm5Data = useForm5Store((state) => state.resetForm5);

  const id = useSubmitForm((state) => state.id);
  const submitSummaryForm = useSubmitForm((state) => state.submitSummaryForm);
  const token = useAuthStore((state) => state.accessToken);
  const submitForm = () => {
    if (form1Data && form2Data && form3Data && form4Data && form5Data) {
      const summaryForm = {
        id: id ? id : undefined,
        form1Data: { ...form1Data },
        form2Data,
        form3Data,
        form4Data,
        form5Data,
      };
      submitSummaryForm(summaryForm, token ?? "");
    } else {
      toast.error("Please fill all the forms..");
    }
  };
  const submitForm2 = () => {
    if (form1Data && form2Data) {
      const summaryForm = {
        id: id ? id : undefined,
        form1Data: { ...form1Data },
        form2Data,
      };
      submitSummaryForm(summaryForm, token ?? "");
    } else {
      toast.error("Please fill all the forms..");
    }
  };
  const steps = [
    {
      label: "Form 1",
      component: (
        <Form1
          onSuccess={() => setCurrentStep(2)}
          form1Data={form1Data ?? undefined}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 2",
      component: (
        <Form2
          onSuccess={() => setCurrentStep(3)}
          form2Data={form2Data ?? undefined}
          isEdit={false}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 3",
      component: (
        <Form3
          onSuccess={() => setCurrentStep(4)}
          form3Data={form3Data ?? undefined}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 4",
      component: (
        <Form4
          onSuccess={() => setCurrentStep(5)}
          form4Data={form4Data ?? undefined}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 5",
      component: <Form5 form5Data={form5Data ?? undefined} />,
    },
  ];

  useEffect(() => {
    return () => {
      resetForm1Data();
      resetForm2Data();
      resetForm3Data();
      resetForm4Data();
      resetForm5Data();
    };
  }, [
    resetForm1Data,
    resetForm2Data,
    resetForm3Data,
    resetForm4Data,
    resetForm5Data,
  ]);

  return (
    <PageWrapper title="Add Persons Details">
      <Stepper
        steps={steps}
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        submitForm={submitForm}
        submitForm2={submitForm2}
        haveFormFilled={hasFormFilled}
      />
    </PageWrapper>
  );
};

export default AddDisabledPersonData;
