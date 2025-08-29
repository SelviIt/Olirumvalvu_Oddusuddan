/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";

type Option = { value: string | number; label: string };

type SelectProps = {
  label: string;
  name: string;
  options: Option[];
  error?: FieldError;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
  disabled?: boolean;
  loading?: boolean;
  fetchError?: boolean;
};

const Select: React.FC<SelectProps> = ({
  label,
  name,
  options,
  error,
  register,
  rules,
  disabled,
  loading,
  fetchError,
}) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-medium text-primary">
      {label} {rules?.required && <span className="text-red-500">*</span>}
    </label>
    <select
      {...register(name, rules)}
      id={name}
      disabled={disabled || loading || !!fetchError}
      className={`mt-1 block w-full rounded-md border px-4 py-2 bg-white ${
        error ? "border-red-500" : "border-primary"
      } shadow-sm focus:border-primary focus:ring-primary disabled:bg-gray-100 sm:text-sm`}
    >
      {loading ? (
        <option value="">Loading...</option>
      ) : fetchError ? (
        <option value="" disabled>
          Error fetching options
        </option>
      ) : (
        <>
          <option value="">Select...</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </>
      )}
    </select>
    {error && (
      <p className="mt-2 text-sm text-red-600">
        {error.message || "This field is required"}
      </p>
    )}
  </div>
);

export default Select;
