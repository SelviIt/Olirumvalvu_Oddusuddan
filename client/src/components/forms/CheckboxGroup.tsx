/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";

type CheckboxOption = {
  label: string;
  value: string;
};

type CheckboxGroupProps = {
  label: string;
  name: string;
  options: CheckboxOption[];
  error?: FieldError | undefined | string | null;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
  isRow?: boolean;
  disabled?: boolean;
  loading?: boolean;
  fetchError?: boolean;
};

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  name,
  options,
  error,
  register,
  rules,
  isRow = false,
  disabled,
  fetchError,
  loading,
}) => {
  // Determine if the error is a single FieldError or an array of errors
  const errorMessage =
    typeof error === "string"
      ? error
      : error && "message" in error
      ? error.message
      : undefined;

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-primary">
        {label} {rules?.required && <span className="text-red-500">*</span>}
      </label>
      <div
        className={`mt-2 ${isRow ? "flex space-x-4" : "space-y-2"}`} // Conditionally apply horizontal or vertical spacing
      >
        {loading ? (
          <option value="">Loading...</option>
        ) : fetchError ? (
          <p>Error fetching options</p>
        ) : (
          options.map((option) => (
            <div key={option.value} className="flex items-center">
              <input
                {...register(name, rules)}
                id={option.value}
                disabled={disabled || loading || !!fetchError}
                type="checkbox"
                value={option.value}
                className={`h-4 w-4 rounded border ${
                  error ? "border-red-500" : "border-primary"
                } text-primary focus:ring-primary`}
              />
              <label
                htmlFor={option.value}
                className="ml-2 text-sm font-medium text-gray-700"
              >
                {option.label}
              </label>
            </div>
          ))
        )}
      </div>
      {errorMessage && (
        <p className="mt-2 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  );
};

export default CheckboxGroup;
