import { useAtom } from "jotai";

import { browserIdAtom, tokenAtom } from "@/atoms";
import { useUserLoginV2Mutation } from "@/query";

export function useGuestLogin() {
  const [browserId] = useAtom(browserIdAtom);
  const [, setToken] = useAtom(tokenAtom);
  const login = useUserLoginV2Mutation();

  const guestLogin = async () => {
    const data = await login.mutateAsync({
      browser_id: browserId,
    });
    await setToken({
      accessToken: data.data.access_token,
      refreshToken: data.data.refresh_token,
      expiresAt: data.data.expires_at,
      issuedAt: data.data.issued_at,
      isAuthenticated: true,
      isInitialized: true,
      role: "guest",
    });
  };

  return guestLogin;
}
