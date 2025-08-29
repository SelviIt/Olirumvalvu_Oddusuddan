import { keepPreviousData, useQuery } from "@tanstack/react-query";
import apiClient from "../api/apiClient";

export const useFetchOne = <T>({
  endpoint,
  id,
}: {
  endpoint: string;
  id: string;
  params?: {
    [key: string]: string | number;
  }
}) => {
  return useQuery<T>({
    queryKey: [endpoint, id],
    queryFn: async () => {
      const { data: response } = await apiClient.get(`${endpoint}/${id}`);
      return response;
    },
    enabled: !!id,
    placeholderData: keepPreviousData
  });
};
