import { useMutation } from "@tanstack/react-query";

import type { ITokenAtom } from "@/atoms";
import { userApiFetch } from "@/lib/api-fetch";
import { getStorage } from "@/lib/jotai";
import type { GetCountriesResponse } from "@/models";

export const useGetCountriesWithAccessToken = () => {
  return useMutation({
    mutationFn: async () => {
      // Atom for access token can't wait until the whole atom is loaded. Thus
      // we need to use getStorage to get the value of the atom directly from the
      // local storage.
      const token = getStorage<ITokenAtom>("token", {}, "cookie");

      return await userApiFetch<GetCountriesResponse>("v1/user/countries", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      });
    },
    mutationKey: ["get-countries"],
  });
};
