import { keepPreviousData, useQuery } from "@tanstack/react-query";
import apiClient from "../api/apiClient";

export const useFetchByParams = <T>({
  endpoint,
  params,
}: {
  endpoint: string;
  params?: {
    [key: string]: string;
  };
}) => {
  return useQuery<T>({
    queryKey: [endpoint, JSON.stringify(params)],
    queryFn: async () => {
      const { data: response } = await apiClient.get(endpoint, {
        params,
      });
      return response;
    },
    placeholderData: keepPreviousData,
  });
};
