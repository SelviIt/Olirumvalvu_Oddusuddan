import React from "react";
import { useForm } from "react-hook-form";
import Input from "../../../components/forms/Input";
import Select from "../../../components/forms/Select";
import PasswordInput from "../../../components/forms/PasswordInput";
import { useCreate } from "../../../hooks/useCreate";
import { useUpdate } from "../../../hooks/useUpdate";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

interface UserFormInputs {
  id?: number;
  userId: string;
  userName: string;
  password?: string;
  roleName: "SuperAdmin" | "Admin" | "OfficeAdmin";
}

export const UserForm: React.FC<{
  user?: UserFormInputs;
  isEdit?: boolean;
}> = ({ user, isEdit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormInputs>({
    defaultValues: user ? user : {},
    mode: "onChange",
    delayError: 500,
  });

  const navigate = useNavigate();

  const { mutateAsync: createUser, isPending: createPending } = useCreate<
    UserFormInputs,
    UserFormInputs
  >({
    endpoint: "users",
  });
  const { mutateAsync: updateUser, isPending: updatePending } = useUpdate<
    UserFormInputs,
    UserFormInputs
  >({
    endpoint: "users",
  });

  const onSubmit = (data: UserFormInputs) => {
    if (user) {
      updateUser({
        id: String(user.id),
        updatedData: {
          ...user,
          userName: data.userName,
        },
      }).then(() => {
        toast.success("User updated successfully");
        navigate(-1);
      });
    } else {
      createUser({
        userId: data.userId,
        userName: data.userName,
        password: data.password,
        roleName: data.roleName,
      }).then(() => {
        toast.success("User created successfully");
        navigate(-1);
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto p-4 bg-white shadow-md rounded-md"
    >
      {/* User ID */}
      <Input
        name="userId"
        label="User ID"
        disabled={isEdit}
        register={register}
        placeholder="Enter User ID"
        error={errors.userId}
        rules={{
          required: "User ID is required",
          pattern: {
            value: /^[a-zA-Z0-9]{3,15}$/,
            message: "User ID must be alphanumeric and 3-15 characters long",
          },
        }}
      />

      {/* User Name */}
      <Input
        name="userName"
        label="User Name"
        register={register}
        placeholder="Enter User Name"
        error={errors.userName}
        rules={{
          required: "User Name is required",
        }}
      />

      {/* Password */}
      {!isEdit ? (
        <PasswordInput
          name="password"
          label="Password"
          register={register}
          placeholder="Enter Password"
          error={errors.password}
          rules={{
            required: "Password is required",
            pattern: {
              value:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
              message:
                "Password must be at least 8 characters, include uppercase, lowercase, number, and special character",
            },
          }}
        />
      ) : null}

      {/* Role */}
      <Select
        name="roleName"
        label="Role"
        disabled={isEdit}
        register={register}
        error={errors.roleName}
        rules={{
          required: "Role is required",
        }}
        options={[
          {
            label: "Super Admin",
            value: "SuperAdmin",
          },
          {
            label: "Admin",
            value: "Admin",
          },
          {
            label: "Office Admin",
            value: "OfficeAdmin",
          },
        ]}
      />

      {/* Submit Button */}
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
