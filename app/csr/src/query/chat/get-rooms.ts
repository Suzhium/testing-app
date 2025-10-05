import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatGetRoomsResponse } from "@/models";

export const useChatGetRoomsQuery = () => {
  return useMutation({
    mutationFn: async (payload?: { page?: number; limit?: number }) => {
      const { page = 1, limit = 10 } = payload || {};

      return await chatApiFetch<IChatGetRoomsResponse>(`/v1/room?page=${page}&limit=${limit}`, {
        method: "GET",
      });
    },
    mutationKey: ["chat-get-room"],
  });
};
