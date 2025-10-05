import { useMutation } from "@tanstack/react-query";

import { authApiFetch } from "@/lib/api-fetch";
import type { validateCredentialResponse } from "@/models";

export const useValidateCredentialMutation = () => {
  return useMutation({
    mutationFn: async (payload: { code: string; id: string }): Promise<validateCredentialResponse> => {
      return await authApiFetch<validateCredentialResponse>("/v1/auth/credential/validate", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-validate-credential"],
  });
};
