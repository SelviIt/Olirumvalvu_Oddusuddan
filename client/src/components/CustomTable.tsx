import React from "react";
import { useNavigate } from "react-router";
import { useFetchAll } from "../hooks/useFetchAll";
import Loader from "./Loader";
import { ClearIcon, FilterIcon, PlusIcon, SearchIcon } from "./icons";
import {
  BaseRow,
  CustomTableProps,
  ColumnAlign,
  FilterOption,
  OptionType,
} from "../types";
import { useDebounce } from "../hooks/useDebounce";

const CustomTable = <T extends BaseRow>(props: CustomTableProps<T>) => {
  const [filterValue, setFilterValue] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [debouncedFilterValue, setDebouncedFilterValue] = React.useState("");
  const [dialogFilters, setDialogFilters] = React.useState<
    Record<string, string>
  >({});
  const [customFilters, setCustomFilters] = React.useState<
    Record<string, string>
  >({});
  const [showFilterDialog, setShowFilterDialog] = React.useState(false);

  const {
    endpoint,
    renderCell,
    columns,
    tableHeader,
    addItemPath,
    rowPadding,
    filters = [],
    refetch = false,
  } = props;

  const debouncedSearch = useDebounce(filterValue);

  const navigate = useNavigate();
  const {
    data: response,
    isLoading,
    isPlaceholderData,
    refetch: refetchList,
  } = useFetchAll<T>({
    endpoint,
    params: {
      page,
      limit: rowsPerPage,
      search: debouncedFilterValue,
      ...customFilters,
    },
  });
  const { data = [], total = 0 } = response || {};
  const pages = Math.ceil(total / rowsPerPage);

  const onSearchChange = (value: string) => {
    setFilterValue(value);
    setPage(1);
  };

  const handleDialogFilterChange = (key: string, value: string) => {
    setDialogFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleFilterSubmit = () => {
    setCustomFilters(dialogFilters);
    setShowFilterDialog(false);
    setPage(1);
  };

  const handleFilterClear = () => {
    setDialogFilters({});
    setCustomFilters({});
    setPage(1);
    setShowFilterDialog(false);
  };

  React.useEffect(() => {
    setDebouncedFilterValue(debouncedSearch);
    setPage(1);
  }, [debouncedSearch]);

  React.useEffect(() => {
    if (refetch) {
      refetchList();
    }
  }, [refetch, refetchList]);

  const filterDialog = showFilterDialog && (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">Filter Options</h2>
        <div className="space-y-4">
          {filters?.map((filter: FilterOption) => (
            <div key={filter.key}>
              <label className="block text-gray-600 mb-2">{filter.label}</label>
              {filter.type === "text" ? (
                <input
                  type="text"
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder={`Enter the ${filter.label}`}
                  value={dialogFilters[filter.key] || ""}
                  onChange={(e) =>
                    handleDialogFilterChange(filter.key, e.target.value)
                  }
                />
              ) : (
                <select
                  className="w-full border rounded-lg px-4 py-2 bg-white"
                  value={dialogFilters[filter.key] || ""}
                  onChange={(e) =>
                    handleDialogFilterChange(filter.key, e.target.value)
                  }
                >
                  <option value="">Select</option>
                  {filter.options?.map((option: OptionType, index) => (
                    <option key={index} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-6 gap-2">
          <button
            className="px-4 py-2 bg-gray-200 rounded-lg"
            onClick={handleFilterClear}
          >
            Clear
          </button>
          <button
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
            onClick={handleFilterSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
  const topContent = (
    <div className="flex flex-col gap-4">
      {tableHeader && (
        <h1 className="text-2xl font-bold text-gray-800">{tableHeader}</h1>
      )}
      <div className="flex justify-between gap-3 items-center">
        <div className="relative w-full sm:max-w-md">
          <input
            type="text"
            placeholder="Search..."
            value={filterValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {filterValue ? (
            <button
              onClick={() => onSearchChange("")}
              className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400"
            >
              <ClearIcon />
            </button>
          ) : (
            <SearchIcon className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400" />
          )}
        </div>
        <div className="flex items-center gap-2">
          {filters.length > 0 && (
            <button
              className="flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
              onClick={() => setShowFilterDialog(true)}
            >
              <FilterIcon />
              <span className="hidden sm:inline ml-2">Filters</span>
              {Object.keys(customFilters).length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full">
                  {Object.keys(customFilters).length}
                </span>
              )}
            </button>
          )}
          {addItemPath && (
            <button
              className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
              onClick={() => navigate(addItemPath)}
            >
              <PlusIcon className="mr-0 sm:mr-2" />
              <span className="hidden sm:inline">Add New</span>
            </button>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-600">Total {total} items</span>
        <div className="flex items-center">
          <label htmlFor="rowsPerPage" className="mr-2 text-gray-600">
            Rows per page:
          </label>
          <select
            id="rowsPerPage"
            className="border rounded-lg px-2 py-1"
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
          >
            {[5, 10, 15].map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const bottomContent = (
    <div className="flex justify-between items-center py-4">
      <span className="text-gray-600">
        Page {page} of {pages}
      </span>
      <div className="flex gap-2">
        <button
          className={`px-4 py-2 text-sm rounded-lg ${
            page === 1 || isPlaceholderData
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1 || isPlaceholderData}
        >
          Previous
        </button>
        <button
          className={`px-4 py-2 text-sm rounded-lg ${
            page === pages || isPlaceholderData
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
          onClick={() => setPage((prev) => Math.min(prev + 1, pages))}
          disabled={page === pages || isPlaceholderData}
        >
          Next
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          {topContent}
          {filterDialog}
          <div className="overflow-x-auto">
            <div
              className="mt-4 border-collapse overflow-y-auto"
              style={{ maxHeight: `calc(5 * 60px)` }}
            >
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-200">
                    {columns.map((column) => (
                      <th
                        key={column.uid}
                        className={`px-4 py-2 font-medium uppercase text-gray-700 ${
                          column.align ?? ColumnAlign.Left
                        }`}
                      >
                        {column.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr>
                      <td
                        colSpan={columns.length}
                        className="text-center py-4 text-gray-500"
                      >
                        No data found
                      </td>
                    </tr>
                  ) : (
                    data.map((item) => (
                      <tr key={item.id} className="border-t">
                        {columns.map((column) => (
                          <td
                            key={column.uid}
                            className={`px-4 text-small ${
                              rowPadding ? "py-4" : "py-2"
                            } whitespace-nowrap ${ColumnAlign.Left}`}
                          >
                            {renderCell(item, column.uid)}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          {bottomContent}
        </div>
      )}
    </div>
  );
};

export default CustomTable;
