import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatGetReadReceiptResponse } from "@/models";

export const useChatGetReadReceiptQuery = () => {
  return useMutation({
    mutationFn: async (roomId: string): Promise<IChatGetReadReceiptResponse> => {
      return await chatApiFetch<IChatGetReadReceiptResponse>(`/v1/room/${roomId}/read-receipt`, {
        method: "GET",
      });
    },
    mutationKey: ["chat-get-read-receipt"],
  });
};
