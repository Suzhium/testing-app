import { userApiFetch } from "@/lib/api-fetch";
import { useMutation } from "@tanstack/react-query";

export const useDeleteAddress = () => {
  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      return await userApiFetch(`v1/user/address/${id}`, {
        method: "DELETE",
      });
    },
    mutationKey: ["delete-address"],
  });
};
