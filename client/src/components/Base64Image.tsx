// Base64Image.tsx
import React from "react";

interface Base64ImageProps {
  base64String: string;
  fileType: string | null;
  alt: string;
}

const Base64Image: React.FC<Base64ImageProps> = ({
  base64String,
  fileType,
  alt,
}) => {
  if (!fileType || !base64String) {
    return (
      <div className="m-auto h-full w-full rounded-full bg-gray-light pt-2 text-center text-xs">
        No Image
      </div>
    );
  }
  const src = `data:image/${fileType};base64, ${base64String}`;
  return <img src={src} alt={alt} className="h-full w-full rounded-full" />;
};

export default Base64Image;