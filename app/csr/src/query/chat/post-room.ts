import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatPostRoomResponse } from "@/models";

export const useChatPostRoomMutation = () => {
  return useMutation({
    mutationFn: async (): Promise<IChatPostRoomResponse> => {
      return await chatApiFetch<IChatPostRoomResponse>("/v1/room", {
        method: "POST",
      });
    },
    mutationKey: ["chat-post-room"],
  });
};
