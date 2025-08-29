/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import apiClient from "../api/apiClient";

interface BaseParams {
  [key: string]: any
}

interface Params extends BaseParams {
  page: number;
  limit: number;
  search?: string;
  itemType?: string;
  filterType?: string;
}

const cleanParams = (params: Params | undefined): Record<string, any> => {
  if (!params) return {};
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );
};

export const useFetchAll = <T>({
  endpoint,
  params,
}: {
  endpoint: string;
  params: Params;
}) => {
  return useQuery<{
    data: T[];
    total: number;
  }>({
    queryKey: [endpoint, JSON.stringify(params)],
    queryFn: async () => {
      const { data: response } = await apiClient.get(endpoint, {
        params: cleanParams(params),
      });
      return {
        data: response.data,
        total: response.total,
      };
    },
    placeholderData: keepPreviousData,
  });
};
