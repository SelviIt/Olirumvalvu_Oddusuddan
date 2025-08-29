import React from "react";
import PageWrapper from "../../components/PageWrapper";
import { UserForm } from "./components/UserForm";
import { useParams } from "react-router";
import { useFetchOne } from "../../hooks/useFetchOne";
import Loader from "../../components/Loader";
import { UserResponse } from "./types";

const EditUser: React.FC = () => {
  const { userId } = useParams();
  const { data, isLoading } = useFetchOne<UserResponse>({
    endpoint: "users",
    id: userId!,
  });
  return (
    <PageWrapper title="Edit User">
      {isLoading ? (
        <Loader />
      ) : (
        <UserForm
          user={{
            id: data?.id,
            roleName: data?.roleName as "SuperAdmin" | "Admin" | "OfficeAdmin",
            userId: data?.userId as string,
            userName: data?.userName as string,
          }}
          isEdit
        />
      )}
    </PageWrapper>
  );
};

export default EditUser;
