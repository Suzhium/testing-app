import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { GetCountriesResponse } from "@/models";

export const useGetCountries = () => {
  return useMutation({
    mutationFn: async () => {
      return await userApiFetch<GetCountriesResponse>("v1/user/countries", {
        method: "GET",
      });
    },
    mutationKey: ["get-countries"],
  });
};
