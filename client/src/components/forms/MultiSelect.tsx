/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import { FieldError, UseFormRegister, RegisterOptions, UseFormSetValue } from "react-hook-form";

type MultiSelectOption = {
  value: string | number;
  label: string;
};

type MultiSelectProps = {
  name: string;
  label: string;
  options: MultiSelectOption[];
  error?: FieldError;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  rules?: RegisterOptions;
};

const MultiSelect: React.FC<MultiSelectProps> = ({
  name,
  label,
  options,
  error,
  register,
  setValue, // Get setValue from react-hook-form
  rules,
}) => {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleOptionChange = (value: string) => {
    const newSelectedValues = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];
    setSelectedValues(newSelectedValues);
  };

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

  // Get the labels of the selected values
  const selectedLabels = options
    .filter((option) => selectedValues.includes(option.value.toString()))
    .map((option) => option.label);

  // Update the form value whenever selectedValues change
  useEffect(() => {
    setValue(name, selectedValues); // Update form value with selected values
  }, [selectedValues, name, setValue]);

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700" htmlFor={name}>
        {label} {rules?.required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative mt-1">
        <div
          className={`flex items-center justify-between border text-sm rounded-md px-4 py-2 bg-white ${
            error ? "border-red-500" : "border-primary"
          } cursor-pointer`}
          onClick={toggleDropdown}
        >
          <span>
            {selectedLabels.length > 0
              ? selectedLabels.join(", ")
              : "Select options..."}
          </span>
          <svg
            className={`w-4 h-4 transform transition-transform ${
              isDropdownOpen ? "rotate-180" : "rotate-0"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
        <input
          type="checkbox"
          id={name}
          className="hidden"
          {...register(name, {
            ...rules,
            value: selectedValues,
          })}
        />
        {isDropdownOpen && (
          <div
            className="absolute z-10 bg-white border mt-1 rounded-md shadow-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="max-h-60 overflow-auto">
              {options.map((option) => (
                <li key={option.value}>
                  <label className="flex items-center px-4 py-2 hover:bg-primary-light text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selectedValues.includes(option.value.toString())}
                      onChange={() =>
                        handleOptionChange(option.value.toString())
                      }
                      className="cursor-pointer"
                    />
                    <span className="ml-2">{option.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}
    </div>
  );
};

export default MultiSelect;
