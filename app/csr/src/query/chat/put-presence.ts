import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatPutPresenceResponse } from "@/models";

export const useChatPutPresenceMutation = () => {
  return useMutation({
    mutationFn: async (): Promise<IChatPutPresenceResponse> => {
      return await chatApiFetch<IChatPutPresenceResponse>("/v1/presence", {
        method: "PUT",
      });
    },
    mutationKey: ["chat-put-presence"],
  });
};
