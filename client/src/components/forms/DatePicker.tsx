/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";

type DatePickerProps = {
  label: string;
  name: string;
  placeholder?: string;
  error?: FieldError;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
};

const DatePicker: React.FC<DatePickerProps> = ({
  label,
  name,
  placeholder,
  error,
  register,
  rules,
}) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-medium text-primary">
      {label} {rules?.required && <span className="text-red-500">*</span>}
    </label>
    <input
      {...register(name, rules)}
      id={name}
      type="date"
      placeholder={placeholder}
      className={`mt-1 block w-full rounded-md border px-4 py-2 ${
        error ? "border-red-500" : "border-primary"
      } shadow-sm focus:border-primary focus:ring-primary sm:text-sm`}
    />
    {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}
  </div>
);

export default DatePicker;
