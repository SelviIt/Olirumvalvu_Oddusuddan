import React, { useState } from "react";
import ConfirmationModal from "./ConfirmationModal";
import { useForm1Store } from "../store/form1Store";
import { useForm2Store } from "../store/form2Store";
import { useForm3Store } from "../store/form3Strore";
import { useForm4Store } from "../store/form4Store";
import { useForm5Store } from "../store/form5Store";

type Step = {
  label: string;
  component: React.ReactNode;
};

type StepperProps = {
  steps: Step[];
  currentStep: number; // 1-based index
  onStepChange: (step: number) => void;
  submitForm?: () => void;
  haveFormFilled?: boolean;
  submitForm2?: () => void;
};

const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  onStepChange,
  submitForm,
  submitForm2,
  haveFormFilled,
}) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const handleStepChange = (step: number) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTop = 0; // For most browsers
    document.body.scrollTop = 0; // For Safari
    onStepChange(step);
  };

  const handleConfirm = () => {
    handleStepChange(currentStep + 1);
    setModalOpen(false);
  };

  const handleCancel = () => {
    setModalOpen(false);
  };

  const form1Data = useForm1Store((state) => state.form1Data);
  const form2Data = useForm2Store((state) => state.form2Data);
  const form3Data = useForm3Store((state) => state.form3Data);
  const form4Data = useForm4Store((state) => state.form4Data);
  const form5Data = useForm5Store((state) => state.form5Data);

  const btnDisabled =
    form1Data === null ||
    form2Data === null ||
    form3Data === null ||
    form4Data === null ||
    form5Data === null;

  const btnDisabled1 = form1Data === null || form2Data === null;

  return (
    <div className="space-y-8 h-full">
      {/* Stepper Navigation */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-0">
        {/* Mobile Step Count */}
        <div className="flex sm:hidden items-center justify-center space-x-2 text-sm font-medium text-gray-700">
          <span
            className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${
              currentStep === 1
                ? "bg-primary text-white"
                : "bg-white text-gray-700"
            }`}
            // onClick={() => onStepChange(1)}
          >
            1
          </span>
          <span>...</span>
          <span
            className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${
              currentStep === Math.ceil(steps.length / 2)
                ? "bg-primary text-white"
                : "bg-white text-gray-700"
            }`}
            // onClick={() => onStepChange(Math.ceil(steps.length / 2))}
          >
            {Math.ceil(steps.length / 2)}
          </span>
          <span>...</span>
          <span
            className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${
              currentStep === steps.length
                ? "bg-primary text-white"
                : "bg-white text-gray-700"
            }`}
            // onClick={() => onStepChange(steps.length)}
          >
            {steps.length}
          </span>
        </div>

        {/* Full Stepper for Larger Screens */}
        <div className="hidden sm:flex flex-col sm:flex-row items-center sm:items-start sm:space-x-2">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = stepNumber < currentStep;

            return (
              <div
                key={index}
                className="flex flex-col items-center sm:flex-row sm:items-center sm:space-x-2"
              >
                {/* Step Circle */}
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold cursor-pointer ${
                    isCompleted
                      ? "bg-primary hover:bg-primary-dark text-white"
                      : isActive
                      ? "bg-primary hover:bg-primary-dark text-white"
                      : "bg-white hover:bg-primary-light hover:text-white text-gray-500"
                  }`}
                  onClick={() => handleStepChange(stepNumber)}
                >
                  {isCompleted ? "✓" : stepNumber}
                </div>

                {/* Step Label */}
                <div
                  className={`text-center sm:text-left text-sm font-medium mt-2 sm:mt-0 ${
                    isActive
                      ? "text-primary"
                      : isCompleted
                      ? "text-gray-500"
                      : "text-gray-700"
                  }`}
                >
                  {step.label}
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`hidden sm:block h-1 w-8 ${
                      isCompleted ? "bg-primary-light" : "bg-white"
                    }`}
                  ></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-1 bg-primary-background">
        {steps[currentStep - 1]?.component}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between border-t border-primary-dark pt-2">
        <button
          onClick={() => handleStepChange(currentStep - 1)}
          disabled={currentStep === 1}
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <p className="font-bold">
          {currentStep} / {steps.length}
        </p>
        {currentStep === steps.length ? (
          <button
            onClick={submitForm}
            disabled={btnDisabled}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Form
          </button>
        ) : (
          <div className="flex items-center gap-2">
            {currentStep === 2 && submitForm2 ? (
              <button
                onClick={submitForm2}
                disabled={btnDisabled1}
                className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Form
              </button>
            ) : null}
            <button
              onClick={() => {
                if (haveFormFilled) {
                  setModalOpen(true);
                } else {
                  handleStepChange(currentStep + 1);
                }
              }}
              disabled={currentStep === steps.length}
              className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
      <ConfirmationModal
        title="Unsaved changes warning!"
        message="You have unsaved changes in this step. If you proceed without saving, your data will be lost. Do you want to continue without saving?"
        cancelButtonText="No"
        confirmButtonText="Yes"
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default Stepper;
