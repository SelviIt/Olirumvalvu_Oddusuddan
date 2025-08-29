import React from "react";
import PageWrapper from "../../components/PageWrapper";
import { DropdownForm } from "./components/DropdownForm";

const AddDropdown: React.FC = () => {
  return (
    <PageWrapper title="Add Dropdown">
      <DropdownForm />
    </PageWrapper>
  );
};

export default AddDropdown;
