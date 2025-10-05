import { userApiFetch } from "@/lib/api-fetch";
import type { IAddressSchema } from "@/models/address";
import { useMutation } from "@tanstack/react-query";

export const useCreateAddress = () => {
  return useMutation({
    mutationFn: async (payload: IAddressSchema & { country: string }) => {
      return await userApiFetch("v1/user/address", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["create-address"],
  });
};
