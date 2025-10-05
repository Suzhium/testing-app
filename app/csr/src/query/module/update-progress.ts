import { useMutation } from "@tanstack/react-query";

import { moduleApiFetch } from "@/lib/api-fetch";
import type { updateProgressRequest } from "@/types";

export const useUpdateProgress = () => {
  return useMutation({
    mutationFn: async (payload: updateProgressRequest) => {
      return await moduleApiFetch(`v1/module/${payload.moduleId}/chapter/${payload.chapterId}/page/${payload.pageId}`, {
        method: "PUT",
      });
    },
    mutationKey: ["update-progress"],
  });
};
