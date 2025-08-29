/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useNavigate } from "react-router";
import ConfirmationModal from "../../components/ConfirmationModal";
import CustomTable from "../../components/CustomTable";
import DropdownMenu from "../../components/DropdownMenu";
import { ColumnAlign } from "../../types";
import { formatDate } from "../../utils";
import { DropdownResponse } from "./types";
import { useDelete } from "../../hooks/useDelete";
import toast from "react-hot-toast";

const Dropdowns = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const [setselectedId, setSetselectedId] = useState<number | null>(null);

  const { mutateAsync, isSuccess } = useDelete({ endpoint:`dropdowns/delete/${setselectedId}` });

  const handleConfirm = () => {
    mutateAsync(setselectedId!).then(() => {
      toast.success("Dropdown deleted successfully");
      setModalOpen(false);
      setSetselectedId(null);
    });
  };

  const handleCancel = () => {
    setModalOpen(false);
    setSetselectedId(null);
  };

  const columns = [
    { name: "#", uid: "id", align: ColumnAlign.Center },
    { name: "Item Name", uid: "itemName" },
    { name: "Item Type", uid: "itemType" },
    { name: "Filter Type", uid: "filterType" },
    { name: "Status", uid: "isActive" },
    { name: "Created At", uid: "createdAt" },
    { name: "Actions", uid: "actions" },
  ];

  const renderCell = React.useCallback(
    (dropdown: DropdownResponse, columnKey: React.Key) => {
      const cellValue = dropdown[columnKey as keyof DropdownResponse];

      switch (columnKey) {
        case "isActive":
          return (
            <span
              className={`px-2 py-1 text-sm rounded ${
                cellValue
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {cellValue ? "Active" : "Inactive"}
            </span>
          );
        case "createdAt":
          return formatDate(cellValue as string);
        case "updatedAt":
          return formatDate(cellValue as string);
        case "actions":
          return (
            <div className="relative">
              <DropdownMenu
                options={[
                  {
                    label: "Edit",
                    action: () => navigate(`/dropdowns/${dropdown.id}`),
                  },
                  {
                    label: "Delete",
                    action: () => {
                      setSetselectedId(dropdown.id);
                      setModalOpen(true);
                    },
                  },
                ]}
              />
            </div>
          );
        default:
          return cellValue;
      }
    },
    [navigate]
  );

  return (
    <div>
      <CustomTable
        key="dropdowns"
        endpoint="/dropdowns"
        tableHeader="Dropdowns"
        columns={columns}
        addItemPath="/dropdowns/add"
        renderCell={renderCell as any}
        refetch={isSuccess}
        filters={[
          {
            key: "itemType",
            type: "text",
            label: "Item Type",
          },
          {
            key: "filterType",
            type: "text",
            label: "Filter Type",
          },
        ]}
      />
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="Delete Dropdown"
        message="Are you sure you want to delete this dropdown?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default Dropdowns;
