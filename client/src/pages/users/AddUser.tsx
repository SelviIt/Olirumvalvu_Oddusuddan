import React from "react";
import PageWrapper from "../../components/PageWrapper";
import { UserForm } from "./components/UserForm";

const AddUser: React.FC = () => {
  return (
    <PageWrapper title="Add User">
      <UserForm />
    </PageWrapper>
  );
};

export default AddUser;
