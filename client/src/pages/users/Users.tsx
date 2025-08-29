/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import ConfirmationModal from "../../components/ConfirmationModal";
import CustomTable from "../../components/CustomTable";
import DropdownMenu from "../../components/DropdownMenu";
import { useDelete } from "../../hooks/useDelete";
import { ColumnAlign } from "../../types";
import { formatDate } from "../../utils";
import { UserResponse } from "./types";

const Users = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const [setselectedId, setSetselectedId] = useState<number | null>(null);

  const { mutateAsync, isSuccess } = useDelete({ endpoint: `users/delete/${setselectedId}` });

  const handleConfirm = () => {
    mutateAsync(setselectedId!).then(() => {
      toast.success("User deleted successfully");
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
    { name: "Name", uid: "userName" },
    { name: "User ID", uid: "userId" },
    { name: "Status", uid: "isActive" },
    { name: "Created At", uid: "createdAt" },
    { name: "Updated At", uid: "updatedAt" },
    { name: "Actions", uid: "actions" },
  ];

  const renderCell = React.useCallback(
    (user: UserResponse, columnKey: React.Key) => {
      const cellValue = user[columnKey as keyof UserResponse];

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
                    action: () => navigate(`/users/${user.id}`),
                  },
                  {
                    label: "Delete",
                    action: () => {
                      setModalOpen(true);
                      setSetselectedId(user.id);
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
        key="users"
        endpoint="/users"
        tableHeader="Users"
        columns={columns}
        refetch={isSuccess}
        addItemPath="/users/add"
        renderCell={renderCell as any}
      />
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="Delete Users"
        message="Are you sure you want to delete this user?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default Users;
