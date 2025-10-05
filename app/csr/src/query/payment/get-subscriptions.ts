import { useQuery } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetSubscriptionsQuery, IPaymentGetSubscriptionsResponse } from "@/models";

export const usePaymentGetSubscriptionsQuery = (config?: Partial<{ enabled: boolean; query?: IPaymentGetSubscriptionsQuery }>) => {
  return useQuery({
    queryFn: async ({ queryKey }: { queryKey: [string, IPaymentGetSubscriptionsQuery] }): Promise<IPaymentGetSubscriptionsResponse> => {
      const [, query] = queryKey;
      let url = "/v1/external/subscription";

      if (query?.status) {
        url += `?status=${query.status}`;
      }

      return await paymentApiFetch<IPaymentGetSubscriptionsResponse>(url, {
        method: "GET",
      });
    },
    queryKey: ["payment-get-subscriptions", config?.query ?? {}],
    enabled: config?.enabled ?? false,
  });
};
