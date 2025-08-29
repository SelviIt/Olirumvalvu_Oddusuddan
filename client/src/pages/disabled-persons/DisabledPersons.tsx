/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import ConfirmationModal from "../../components/ConfirmationModal";
import CustomTable from "../../components/CustomTable";
import DropdownMenu from "../../components/DropdownMenu";
import { formatDate } from "../../utils";
import { DisabledPersonsResponse } from "./types";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useDelete } from "../../hooks/useDelete";

const DisabledPersons = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const [setselectedId, setSetselectedId] = useState<number | null>(null);

  const { mutateAsync, isSuccess } = useDelete({ endpoint: "general-informations/delete" });

  const handleConfirm = () => {
    mutateAsync(setselectedId!).then(() => {
      toast.success("Data deleted successfully");
      setModalOpen(false);
      setSetselectedId(null);
    });
  };

  const handleCancel = () => {
    setModalOpen(false);
    setSetselectedId(null);
  };

  const columns = [
    { name: "Code No", uid: "codeNo" },
    { name: "Group Name", uid: "groupName" },
    { name: "Evaludation Date", uid: "evaluationDate" },
    { name: "Evaluator Name", uid: "evaluatorName" },
    { name: "Head of Household", uid: "headOfHousehold" },
    {name: "Status", uid: "isActive"},
    { name: "Actions", uid: "actions" },
  ];

  const renderCell = React.useCallback(
    (person: DisabledPersonsResponse, columnKey: React.Key) => {
      const cellValue = person[columnKey as keyof DisabledPersonsResponse];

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
        case "evaluationDate":
          return formatDate(cellValue as string, "dd LLL yyyy");
        case "actions":
          return (
            <div className="relative">
              <DropdownMenu
                options={[
                  {
                    label: "Edit",
                    action: () => navigate(`/disabled-persons/${person.codeNo}`),
                  },
                  {
                    label: "Delete",
                    action: () => {
                      setModalOpen(true);
                      setSetselectedId(person.id)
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
        key="general-informations"
        endpoint="general-informations"
        tableHeader="Data Entries"
        columns={columns}
        refetch={isSuccess}
        addItemPath="/disabled-persons/add"
        renderCell={renderCell as any}
      />
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="Delete Data Entry"
        message="Are you sure you want to delete this data entry?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default DisabledPersons;
