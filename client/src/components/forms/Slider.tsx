/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import {
  FieldError,
  UseFormRegister,
  RegisterOptions,
  UseFormSetValue,
} from "react-hook-form";

type SliderProps = {
  label: string;
  name: string;
  error?: FieldError;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  rules?: RegisterOptions;
  min?: number;
  max?: number;
  step?: number;
};

const Slider: React.FC<SliderProps> = ({
  label,
  name,
  error,
  register,
  setValue,
  rules,
  min = 0,
  max = 100,
  step = 1,
}) => {
  const [value, setValueState] = useState<number>(min);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(event.target.value);
    setValueState(newValue);

    // Update form state
    setValue(name, newValue);
  };

  const errorMessage = error?.message;

  useEffect(() => {
    // Initialize the value when the component mounts
    setValue(name, value);
  }, [value, name, setValue]);

  return (
    <div className="mb-4 relative">
      <label htmlFor={name} className="block text-sm font-medium text-primary">
        {label} {rules?.required && <span className="text-red-500">*</span>}
      </label>

      <div className="mt-2 space-y-2">
        <div className="flex items-center w-full">
          <input
            {...register(name, rules)}
            id={name}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleChange}
            className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer transition-all duration-200 ease-in-out"
            style={{
              background: `linear-gradient(to right, #3b82f6 ${
                ((value - min) / (max - min)) * 100
              }%, #e5e7eb 0%)`,
            }}
          />
          <span className="ml-2 text-sm font-medium text-gray-700">
            {value}
          </span>
        </div>
      </div>
      {/* Error message handling */}
      {errorMessage && (
        <div className="mt-2 text-sm text-red-600">{errorMessage}</div>
      )}
    </div>
  );
};

export default Slider;
