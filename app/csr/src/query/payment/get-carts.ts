import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetCartsParams, IPaymentGetCartsResponse } from "@/models";

export const usePaymentGetCartsQuery = () => {
  return useMutation({
    mutationFn: async (query: IPaymentGetCartsParams): Promise<IPaymentGetCartsResponse> => {
      let url = "/v1/external/cart";

      const queryParams: (keyof IPaymentGetCartsParams)[] = ["page", "limit", "order_by", "sort_by", "kind", "status"];

      const queryStrings = queryParams
        .filter((param) => query[param])
        .map((param) => `${param}=${query[param]}`)
        .join("&");

      if (queryStrings) {
        url += `?${queryStrings}`;
      }

      return await paymentApiFetch<IPaymentGetCartsResponse>(url, {
        method: "GET",
      });
    },
    mutationKey: ["payment-get-carts"],
  });
};
