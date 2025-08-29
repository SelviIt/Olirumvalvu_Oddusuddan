import React from "react";
import PageWrapper from "../../components/PageWrapper";
import { DropdownForm } from "./components/DropdownForm";
import { useParams } from "react-router";
import { useFetchOne } from "../../hooks/useFetchOne";
import Loader from "../../components/Loader";
import { DropdownResponse } from "./types";

const EditDropdown: React.FC = () => {
  const { dropdownId } = useParams();
  const { data, isLoading } = useFetchOne<DropdownResponse>({
    endpoint: "dropdowns",
    id: dropdownId!,
  });
  return (
    <PageWrapper title="Edit Dropdown">
      {isLoading ? (
        <Loader />
      ) : (
        <DropdownForm
          dropdown={{
            id: data?.id,
            filterType: data?.filterType as string,
            itemName: data?.itemName as string,
            itemType: data?.itemType as string,
          }}
        />
      )}
    </PageWrapper>
  );
};

export default EditDropdown;
