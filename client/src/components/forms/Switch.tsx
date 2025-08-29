/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import {
  FieldError,
  UseFormRegister,
  RegisterOptions,
  UseFormSetValue,
  UseFormClearErrors,
} from "react-hook-form";

type SwitchProps = {
  label: string;
  name: string;
  error?: FieldError;
  description: string;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  clearErrors: UseFormClearErrors<any>; // Added clearErrors prop
  rules?: RegisterOptions;
  isRow?: boolean;
};

const Switch: React.FC<SwitchProps> = ({
  label,
  name,
  error,
  register,
  setValue,
  clearErrors,
  rules,
  isRow = false,
  description,
}) => {
  // Local state to handle toggle movement
  const [isChecked, setIsChecked] = useState(false);

  const handleToggle = () => {
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);

    // Manually update the form value using setValue
    setValue(name, newCheckedState);

    // If checkbox is checked, clear the error message
    if (newCheckedState) {
      clearErrors(name); // Clears the error message
    }
  };

  const errorMessage = error?.message;

  useEffect(() => {
    // Ensure the form value is updated when the component first renders
    setValue(name, isChecked);
  }, [isChecked, name, setValue]);

  return (
    <div className="mb-4 relative">
      <label htmlFor={name} className="block text-sm font-medium text-primary">
        {label} {rules?.required && <span className="text-red-500">*</span>}
      </label>

      <div
        className={`mt-2 ${
          isRow ? "flex items-center space-x-4" : "space-y-2"
        }`}
      >
        <label
          htmlFor={name}
          className={`inline-flex items-center cursor-pointer relative`}
        >
          <input
            {...register(name, rules)}
            id={name}
            type="checkbox"
            checked={isChecked}
            onChange={handleToggle}
            className="sr-only"
          />
          <div
            className={`relative inline-block w-12 h-6 rounded-full transition-all duration-200 ease-in-out ${
              error ? "border-red-500" : ""
            } ${isChecked ? "bg-primary" : "bg-gray-200"} `}
          >
            <div
              className={`block w-full h-full rounded-full transition-all duration-200 ease-in-out`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all duration-200 ease-in-out ${
                  isChecked ? "transform translate-x-6" : ""
                }`}
              ></span>
            </div>
          </div>
          <span className="ml-3 text-sm font-medium text-gray-700">
            {description}
          </span>
        </label>
      </div>

      {/* Ensure the space for error message */}
      <div className="mt-2">
        {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default Switch;
