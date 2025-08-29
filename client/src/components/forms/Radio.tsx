/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";

type RadioOption = {
  label: string;
  value: string;
};

type RadioProps = {
  label: string;
  name: string;
  options: RadioOption[];
  error?: FieldError;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
  isRow?: boolean;
  loading?: boolean;
  fetchError?: boolean;
};

const Radio: React.FC<RadioProps> = ({
  label,
  name,
  options,
  error,
  register,
  rules,
  isRow = false, // Default to vertical layout
  loading = false,
  fetchError,
}) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-primary">
      {label} {rules?.required && <span className="text-red-500">*</span>}
    </label>
    <div
      className={`mt-2 ${
        isRow ? "flex space-x-4" : "space-y-2"
      }`}
    >
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : fetchError ? (
        <p className="text-red-600">Error fetching options</p>
      ) : (
        options.map((option) => (
          <div key={option.value} className="flex items-center">
            <input
              {...register(name, rules)}
              id={option.value}
              type="radio"
              value={option.value}
              name={name}
              className={`h-4 w-4 rounded border ${
                error ? "border-red-500" : "border-primary"
              } text-primary focus:ring-primary`}
            />
            <label
              htmlFor={option.value}
              className="ml-2 text-sm font-medium w-full text-gray-700"
            >
              {option.label}
            </label>
          </div>
        ))
      )}
    </div>
    {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}
  </div>
);

export default Radio;
