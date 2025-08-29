import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/apiClient";
import toast from "react-hot-toast";

export const useUpdate = <T, U>({ endpoint }: { endpoint: string }) => {
  const queryClient = useQueryClient();

  return useMutation<U, unknown, { id: string; updatedData: T }>({
    mutationFn: async ({ id, updatedData }) => {
      const { data } = await apiClient.put(`${endpoint}/${id}`, updatedData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [endpoint],
      });
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error?.response?.data?.message);
    },
  });
};
