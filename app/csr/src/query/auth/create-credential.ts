import { useMutation } from "@tanstack/react-query";

import { authApiFetch } from "@/lib/api-fetch";
import type { CreateCredentialRequest, CreateCredentialResponse } from "@/models";

export const useCreateCredentiallMutation = () => {
  return useMutation({
    mutationFn: async (payload: Partial<CreateCredentialRequest>) => {
      return await authApiFetch<CreateCredentialResponse>("/v1/auth/credential", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-create-credential"],
  });
};
