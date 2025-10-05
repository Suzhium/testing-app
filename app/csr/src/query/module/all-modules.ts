import { useMutation } from "@tanstack/react-query";

import { moduleApiFetch } from "@/lib/api-fetch";

export const allModules = () => {
  return useMutation({
    mutationFn: async (payload: { pillar: string }) => {
      return await moduleApiFetch(`v1/module/modules?pillar=${payload.pillar}`, {
        method: "GET",
      });
    },
    mutationKey: ["learn-all-modules"],
  });
};
