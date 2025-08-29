/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { FieldError, UseFormRegister, RegisterOptions } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type PasswordInputProps = {
  label: string;
  name: string;
  placeholder?: string;
  error?: FieldError;
  register: UseFormRegister<any>;
  rules?: RegisterOptions;
  disabled?: boolean;
};

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  name,
  placeholder,
  error,
  register,
  rules,
  disabled,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-primary">
        {label} {rules?.required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input
          {...register(name, rules)}
          id={name}
          disabled={disabled}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          className={`mt-1 block w-full rounded-md border px-4 py-2 ${
            error ? "border-red-500" : "border-primary"
          } shadow-sm focus:border-primary focus:ring-primary disabled:bg-gray-100 sm:text-sm`}
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="absolute inset-y-0 right-3 flex items-center text-gray-500"
        >
          {showPassword ? <FaEye /> : <FaEyeSlash />}
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error.message || "This field is required"}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;
