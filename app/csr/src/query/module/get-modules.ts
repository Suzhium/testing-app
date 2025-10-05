import { useMutation } from "@tanstack/react-query";

import { moduleApiFetch } from "@/lib/api-fetch";

export const useGetModules = () => {
  return useMutation({
    mutationFn: async (payload: { pillar: string; limit?: number }) => {
      return await moduleApiFetch(`v1/module?pillar=${payload.pillar}&limit=${payload.limit ?? 100}`, {
        method: "GET",
      });
    },
    mutationKey: ["get-modules"],
  });
};
