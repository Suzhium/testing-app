import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetProductParams, IPaymentGetProductResponse } from "@/models";

export const usePaymentGetProductQuery = () => {
  return useMutation({
    mutationFn: async (query: IPaymentGetProductParams): Promise<IPaymentGetProductResponse> => {
      let url = "/v1/external/product";

      const queryParams: (keyof IPaymentGetProductParams)[] = [
        "page",
        "limit",
        "order_by",
        "sort_by",
        "country",
        "category",
        "sub_category",
        "name",
        "kind",
        "life_stage",
        "vendor",
      ];

      const queryStrings = queryParams
        .filter((param) => query[param])
        .map((param) => `${param}=${encodeURIComponent(query[param] || "")}`)
        .join("&");

      if (queryStrings) {
        url += `?${queryStrings}`;
      }

      return await paymentApiFetch<IPaymentGetProductResponse>(url, {
        method: "GET",
      });
    },
    mutationKey: ["payment-get-product"],
  });
};
