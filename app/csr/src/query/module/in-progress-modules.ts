import { useMutation } from "@tanstack/react-query";

import { moduleApiFetch } from "@/lib/api-fetch";

export const useInProgressModules = () => {
  return useMutation({
    mutationFn: async () => {
      return await moduleApiFetch("/v1/module/progress?status=IN_PROGRESS", {
        method: "GET",
      });
    },
    mutationKey: ["learn-in-progress-modules"],
  });
};
