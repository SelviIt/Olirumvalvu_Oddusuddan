/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";

type CheckboxProps = {
  label: string;
  name: string;
  error?: FieldError;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
};

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  name,
  error,
  register,
  rules,
}) => (
  <div className="mb-4">
    <div className="flex items-center">
      <input
        {...register(name, rules)}
        id={name}
        type="checkbox"
        className={`h-4 w-4 rounded border ${
          error ? "border-red-500" : "border-primary"
        } text-primary focus:ring-primary`}
      />
      <label htmlFor={name} className="ml-2 text-sm font-medium text-primary">
        {label} {rules?.required && <span className="text-red-500">*</span>}
      </label>
    </div>
    {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}
  </div>
);

export default Checkbox;
