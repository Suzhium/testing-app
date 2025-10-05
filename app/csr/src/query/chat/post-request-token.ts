import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatPostRequestTokenResponse } from "@/models";

export const useChatPostRequestTokenQuery = () => {
  return useMutation({
    mutationFn: async (): Promise<IChatPostRequestTokenResponse> => {
      return await chatApiFetch<IChatPostRequestTokenResponse>("/v1/request-token", {
        method: "POST",
      });
    },
    mutationKey: ["chat-post-request-token"],
  });
};
