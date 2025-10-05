import { userApiFetch } from "@/lib/api-fetch";
import type { IAddressSchema } from "@/models/address";
import { useMutation } from "@tanstack/react-query";

export const useUpdateAddress = () => {
  return useMutation({
    mutationFn: async (payload: IAddressSchema) => {
      return await userApiFetch(`v1/user/address/${payload.id}`, {
        method: "PUT",
        body: payload,
      });
    },
    mutationKey: ["update-address"],
  });
};
