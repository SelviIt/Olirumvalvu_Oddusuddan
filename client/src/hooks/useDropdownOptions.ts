import { DropdownResponse } from "../pages/dropdown/types";
import { useFetchAll } from "./useFetchAll";

interface DropdownOption {
  label: string;
  value: string;
}

interface UseDropdownOptionsProps {
  endpoint: string;
  params: {
    itemType?: string;
    filterType?: string;
  };
}

export const useDropdownOptions = ({
  endpoint,
  params,
}: UseDropdownOptionsProps) => {
  const { data, isLoading, isError } = useFetchAll<DropdownResponse>({
    endpoint,
    params: {
      ...params,
      page: 1,
      limit: 1000,
    },
  });

  const options: DropdownOption[] =
    data?.data
      ?.filter((item) =>
        params.filterType ? item.filterType === params.filterType : true
      )
      .map((item) => ({
        label: item.itemName,
        value: item.itemName,
      })) ?? [];

  return { options, isLoading, isError };
};
