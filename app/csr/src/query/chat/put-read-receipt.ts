import { useMutation } from "@tanstack/react-query";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatPutReadReceiptRequest, IChatPutReadReceiptResponse } from "@/models";

export const useChatPutReadReceiptMutation = () => {
  return useMutation({
    mutationFn: async (payload: { roomId: string; data: IChatPutReadReceiptRequest }): Promise<IChatPutReadReceiptResponse> => {
      return await chatApiFetch<IChatPutReadReceiptResponse>(`/v1/room/${payload.roomId}/read-receipt`, {
        method: "PUT",
        body: payload.data,
      });
    },
    mutationKey: ["chat-put-read-receipt"],
  });
};
