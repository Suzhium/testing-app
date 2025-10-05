import { userApiFetch } from "@/lib/api-fetch";
import type { IGetAddressDetailResponse } from "@/models/address";
import { useMutation } from "@tanstack/react-query";

export const useGetAddressDetail = () => {
  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      return await userApiFetch<IGetAddressDetailResponse>(`v1/user/address/${id}`, {
        method: "GET",
      });
    },
    mutationKey: ["get-address-detail"],
  });
};
