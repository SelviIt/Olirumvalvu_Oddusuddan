/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";

type InputProps = {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  error?: FieldError;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
  disabled?: boolean;
};

const Input: React.FC<InputProps> = ({
  label,
  name,
  placeholder,
  type = "text",
  error,
  register,
  rules,
  disabled,
}) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-medium text-primary">
      {label} {rules?.required && <span className="text-red-500">*</span>}
    </label>
    <input
      {...register(name, rules)}
      id={name}
      type={type}
      disabled={disabled}
      placeholder={placeholder}
      className={`mt-1 block w-full rounded-md border px-4 py-2 ${
        error ? "border-red-500" : "border-primary"
      } shadow-sm focus:border-primary focus:ring-primary sm:text-sm disabled:bg-gray-100`}
    />
    {error && (
      <p className="mt-2 text-sm text-red-600">
        {error.message || "This field is required"}
      </p>
    )}
  </div>
);

export default Input;
