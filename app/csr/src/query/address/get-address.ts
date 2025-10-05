import { userApiFetch } from "@/lib/api-fetch";
import type { IGetAddressResponse } from "@/models/address";
import { useMutation } from "@tanstack/react-query";

export const useGetAddress = () => {
  return useMutation({
    mutationFn: async ({
      is_default = "",
    }: {
      is_default?: boolean | string;
    }) => {
      return await userApiFetch<IGetAddressResponse>(`v1/user/address?is_default=${is_default}`, {
        method: "GET",
      });
    },
    mutationKey: ["get-address"],
  });
};
