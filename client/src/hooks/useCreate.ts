import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiClient from "../api/apiClient";

export const useCreate = <T, U>({ endpoint }: { endpoint: string }) => {
  const queryClient = useQueryClient();

  return useMutation<U, unknown, T>({
    mutationFn: async (newData: T) => {
      const { data } = await apiClient.post(endpoint, newData);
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
    }
  });
};
