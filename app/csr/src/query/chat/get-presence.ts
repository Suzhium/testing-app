import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatGetPresenceResponse } from "@/models";

export const useChatGetPresenceQuery = () => {
  return useMutation({
    mutationFn: async (roomId: string): Promise<IChatGetPresenceResponse> => {
      return await chatApiFetch<IChatGetPresenceResponse>(`/v1/room/${roomId}/presence`, {
        method: "GET",
      });
    },
    mutationKey: ["chat-get-presence"],
  });
};
