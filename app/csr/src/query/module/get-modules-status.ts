import { useMutation } from "@tanstack/react-query";

import { moduleApiFetch } from "@/lib/api-fetch";

export const useGetModulesStatus = () => {
  return useMutation({
    mutationFn: async (payload: { status: string; limit?: number }) => {
      return await moduleApiFetch(`v1/module/progress?status=${payload.status}&limit=${payload.limit || 10}`, {
        method: "GET",
      });
    },
    mutationKey: ["get-modules-status"],
  });
};
