import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import Input from "../../../components/forms/Input";
import { useCreate } from "../../../hooks/useCreate";
import { useUpdate } from "../../../hooks/useUpdate";

interface DropdownFormInputs {
  id?: number;
  itemName: string;
  itemType: string;
  filterType: string;
  isActive?: boolean;
}

export const DropdownForm: React.FC<{ dropdown?: DropdownFormInputs }> = ({
  dropdown,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DropdownFormInputs>({
    defaultValues: dropdown ? dropdown : {},
    mode: "onChange",
    delayError: 500,
  });

  const navigate = useNavigate();

  const { mutateAsync: createUser, isPending: createPending } = useCreate<
    DropdownFormInputs,
    DropdownFormInputs
  >({
    endpoint: "dropdowns",
  });
  const { mutateAsync: updateUser, isPending: updatePending } = useUpdate<
    DropdownFormInputs,
    DropdownFormInputs
  >({
    endpoint: "dropdowns",
  });

  const onSubmit = (data: DropdownFormInputs) => {
    if (dropdown) {
      updateUser({
        id: String(dropdown.id),
        updatedData: {
          itemName: data.itemName,
          itemType: data.itemType,
          filterType: data.filterType,
        },
      }).then(() => {
        toast.success("Dropdown updated successfully");
        navigate(-1);
      });
    } else {
      createUser({
        itemName: data.itemName,
        itemType: data.itemType,
        filterType: data.filterType,
      }).then(() => {
        toast.success("Dropdown created successfully");
        navigate(-1);
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto p-4 bg-white shadow-md rounded-md"
    >
      <Input
        name="itemName"
        label="Item Name"
        register={register}
        placeholder="Enter Item Name"
        error={errors.itemName}
        rules={{
          required: "Item Name is required",
        }}
      />

      <Input
        name="itemType"
        label="Item Type"
        register={register}
        placeholder="Enter Item Type"
        error={errors.itemType}
        rules={{
          required: "Item Type is required",
        }}
      />

      <Input
        name="filterType"
        label="Filter Type"
        register={register}
        error={errors.filterType}
        placeholder="Fliter Type"
      />

      <div>
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
        >
          {createPending || updatePending ? "Submiting..." : "Submit"}
        </button>
      </div>
    </form>
  );
};
