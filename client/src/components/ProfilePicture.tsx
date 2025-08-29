import React, { useState, useEffect } from "react";
import { useController, Control } from "react-hook-form";

interface ProfilePictureProps {
  control: Control;
  name: string;
  defaultValue?: string;
  onImageChange?: (base64Image: string) => void;
}

const ProfilePicture: React.FC<ProfilePictureProps> = ({
  control,
  name,
  defaultValue,
  onImageChange,
}) => {
  const [imageSrc, setImageSrc] = useState<string | undefined>(defaultValue);

  const { field } = useController({
    name,
    control,
    defaultValue: defaultValue || "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImageSrc(base64String);
        field.onChange(base64String);

        if (onImageChange) {
          onImageChange(base64String);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setImageSrc(undefined); // Clear the image preview
    field.onChange(""); // Reset the form value
    if (onImageChange) {
      onImageChange(""); // Notify the parent if required
    }
  };

  useEffect(() => {
    if (defaultValue) {
      setImageSrc(defaultValue);
    }
  }, [defaultValue]);

  return (
    <div className="space-y-2">
      <div className="relative w-24 h-24 space-y-1">
        <input
          type="file"
          accept="image/*"
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={handleFileChange}
          id="profile-picture-upload"
        />
        <label
          htmlFor="profile-picture-upload"
          className="absolute inset-0 cursor-pointer flex items-center justify-center bg-gray-100 border rounded-sm overflow-hidden"
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Profile"
              className="w-full h-full object-cover rounded-md"
            />
          ) : (
            <span className="text-gray-500">No Image</span>
          )}
          <span className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
              />
            </svg>
          </span>
        </label>
      </div>
      {imageSrc && (
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
        >
          Remove Picture
        </button>
      )}
    </div>
  );
};

export default ProfilePicture;
