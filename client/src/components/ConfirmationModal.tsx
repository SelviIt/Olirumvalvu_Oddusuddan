import React from "react";

type ConfirmationModalProps = {
  isOpen: boolean;
  onClose?: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmButtonText = "Yes",
  cancelButtonText = "No",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-4">
        {/* Modal Header */}
        <div className="border-b pb-3">
          <h2 className="text-lg font-bold">{title}</h2>
        </div>

        {/* Modal Body */}
        <div className="py-4">
          <p className="text-sm text-gray-600">{message}</p>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end gap-2 border-t pt-3">
          <button
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
            onClick={onCancel}
          >
            {cancelButtonText}
          </button>
          <button
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
            onClick={onConfirm}
          >
            {confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
