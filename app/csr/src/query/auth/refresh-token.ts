import { useMutation } from "@tanstack/react-query";

import type { ITokenAtom } from "@/atoms";
import { userApiFetch } from "@/lib/api-fetch";
import { getStorage } from "@/lib/jotai";
import type { IRefreshTokenResponse } from "@/models";

export const useUserRefreshTokenMutation = () => {
  return useMutation({
    mutationFn: async (): Promise<IRefreshTokenResponse> => {
      const token = getStorage<ITokenAtom>("token", {}, "cookie");

      return await userApiFetch<IRefreshTokenResponse>("/v1/user/refresh-token", {
        method: "POST",
        body: {
          refresh_token: token.refreshToken,
        },
      });
    },
    mutationKey: ["auth-refresh-token"],
  });
};
