import { useMutation } from "@tanstack/react-query";

import { moduleApiFetch } from "@/lib/api-fetch";
import type { IGetModuleDetailResponse } from "@/models";

export const useGetModuleDetail = () => {
  return useMutation({
    mutationFn: async (payload: { id: string }): Promise<IGetModuleDetailResponse> => {
      return await moduleApiFetch(`v1/module/${payload.id}`, {
        method: "GET",
      });
    },
    mutationKey: ["get-module-detail"],
  });
};
