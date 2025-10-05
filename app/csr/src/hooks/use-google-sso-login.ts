import { env } from "@env";
import { useGoogleLogin } from "@react-oauth/google";
import { useAtom } from "jotai";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { tokenAtom } from "@/atoms";
import { useValidateSso } from "@/query/auth/validate-sso";

export const useGoogleSSoLogin = () => {
  const validateSso = useValidateSso();
  const [, setToken] = useAtom(tokenAtom);
  const _navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  const googleLogin = useGoogleLogin({
    scope: "email profile openid",
    flow: "auth-code",
    onSuccess: (codeResponse) => {
      exchangeCodeForToken(codeResponse.code);
    },
  });

  const exchangeCodeForToken = async (code: string) => {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: code,
        client_id: env.VITE_GOOGLE_CLIENT_ID,
        client_secret: env.VITE_GOOGLE_CLIENT_SECRET,
        redirect_uri: env.VITE_SSR_URL,
        grant_type: "authorization_code",
      }),
    });
    const data = await response.json();
    verifySSO(data.id_token);
  };

  const verifySSO = async (token: string) => {
    const response = await validateSso.mutateAsync({
      sso: "google",
      token: token,
    });
    setToken({
      accessToken: response.data.login_response.access_token,
      refreshToken: response.data.login_response.refresh_token,
      expiresAt: response.data.login_response.expires_at,
      issuedAt: response.data.login_response.issued_at,
      isAuthenticated: true,
      isInitialized: true,
      role: "user",
    });
    const redirectUrl = searchParams.get("redirectTo") || "/";
    const sourceUrl = searchParams.get("source") || "";
    const isFreeTrial = searchParams.get("ft") || "false";

    toast.success(t("login.login_successful"), {
      style: {
        background: "white",
        border: "none",
      },
    });

    window.location.replace(`${redirectUrl}?source=${sourceUrl}&ft=${isFreeTrial}`);
  };

  return googleLogin;
};
