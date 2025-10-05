import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatGetMessageParam, IChatGetMessageResponse } from "@/models";

export const useChatGetMessageQuery = () => {
  return useMutation({
    mutationFn: async (payload: { roomId: string; params: IChatGetMessageParam }): Promise<IChatGetMessageResponse> => {
      let url = `/v1/room/${payload.roomId}/message`;

      const queryParams: (keyof IChatGetMessageParam)[] = ["limit", "page", "sort_by", "order_by"];
      const queryStrings = queryParams
        .filter((param) => payload.params[param])
        .map((param) => `${param}=${payload.params[param]}`)
        .join("&");

      if (queryStrings) {
        url += `?${queryStrings}`;
      }

      return await chatApiFetch<IChatGetMessageResponse>(url, {
        method: "GET",
      });
    },
    mutationKey: ["chat-get-message"],
  });
};
