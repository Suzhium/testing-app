import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { GetLanguageResponse } from "@/models";

export const useGetLanguages = () => {
  return useMutation({
    mutationFn: async () => {
      return await userApiFetch<GetLanguageResponse>("v1/user/languages", {
        method: "GET",
      });
    },
    mutationKey: ["get-languages"],
  });
};
