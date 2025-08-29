import React, { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import html2canvas from "html2canvas";
import { UseFormSetValue } from "react-hook-form";
import { Form5Data } from "../types";

const SignaturePadComponent: React.FC<{
  setValue: UseFormSetValue<Form5Data>;
  index: number;
  name?: string;
  width?: number;
  height?: number;
}> = ({ setValue, index, name, width, height }) => {
  const sigCanvas = useRef<SignatureCanvas | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Loading state

  const clear = () => {
    if (sigCanvas.current) {
      sigCanvas.current.clear();
    }
  };

  const save = async () => {
    if (sigCanvas.current) {
      setIsLoading(true); // Start loading
      try {
        const canvas = await html2canvas(sigCanvas.current.getCanvas());
        const imgData = canvas.toDataURL("image/png");
        setValue(`confirmation.${index}.confirmerSignature`, imgData); // Update form value
      } catch (error) {
        console.error("Error saving signature:", error);
      } finally {
        setIsLoading(false); // End loading
        clear(); // Clear canvas
      }
    }
  };

  return (
    <div>
      <label
        htmlFor="name"
        className="text-primary flex items-center gap-2 text-sm font-normal leading-6"
      >
        {name}
      </label>
      <div className="rounded-lg border border-primary">
        <SignatureCanvas
          penColor="black"
          canvasProps={{
            width: width ?? 500,
            height: height ?? 150,
            className: "sigCanvas",
          }}
          ref={sigCanvas}
        />
      </div>
      <div className="flex items-center mt-1 gap-2">
        <button
          onClick={(e) => {
            e.preventDefault();
            clear();
          }}
          disabled={isLoading}
          className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400 disabled:opacity-50"
        >
          Clear
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            save();
          }}
          disabled={isLoading} 
          className={`px-4 py-2 rounded-md ${
            isLoading
              ? "bg-gray-300 text-black disabled:opacity-50"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          {isLoading ? "Processing..." : "Save"}
        </button>
      </div>
    </div>
  );
};

export default SignaturePadComponent;
