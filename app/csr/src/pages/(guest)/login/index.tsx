import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, CircleAlert, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import type * as React from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import type { z } from "zod";

import zoraLogo from "@/assets/login/zora-logo.webp";
import GoogleLogo from "@/assets/sso/Google.svg";
import { tokenAtom } from "@/atoms/auth";
import { Button } from "@/components/common/button";
import { Form, FormControl, FormField, FormItem } from "@/components/common/form";
import { Input } from "@/components/common/input";
import { Icons } from "@/components/icons";
import ShowIf from "@/components/show-if";
import { useGoogleSSoLogin } from "@/hooks/use-google-sso-login";
import { clearAllStorage } from "@/lib/jotai";
import type { ILoginFormRequest } from "@/models";
import { LoginFormRequestSchema } from "@/models";
import { useUserLoginV2Mutation } from "@/query";

import styles from "./login.module.scss";

export function Component() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className={styles.login}>
      <div className={styles.login__left}>
        <div className={styles.login__header}>
          <ArrowLeft onClick={() => navigate(-1)} />
          <img src={zoraLogo} alt="zora logo" className={styles.login__logo} />
        </div>
        <p className={styles.login__welcomeText}>{t("login.welcome")}</p>
        <UserAuthForm />
      </div>
      <div className={styles.login__right} />
    </div>
  );
}

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  // State
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [, setToken] = useAtom(tokenAtom);

  // Hooks
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();
  const googleLogin = useGoogleSSoLogin();

  // Query
  const loginMutation = useUserLoginV2Mutation();

  // Functions
  const form = useForm<ILoginFormRequest>({
    resolver: zodResolver(LoginFormRequestSchema),
  });

  const onSubmit = async (values: z.infer<typeof LoginFormRequestSchema>) => {
    // NOTE: This is to ensure the new user logged in with clean slate and no data from previous user is retained
    clearAllStorage();

    try {
      const data = await loginMutation.mutateAsync(values);
      setToken({
        accessToken: data.data.access_token,
        refreshToken: data.data.refresh_token,
        expiresAt: data.data.expires_at,
        issuedAt: data.data.issued_at,
        isAuthenticated: true,
        isInitialized: true,
        role: "user",
      });

      const redirectUrl = searchParams.get("redirectTo") || "/";
      const isFreeTrial = searchParams.get("ft") || "false";
      window.location.href = `${redirectUrl}?ft=${isFreeTrial}`;
      toast.success(t("login.login_successful"), {
        style: {
          background: "white",
          border: "none",
        },
      });
      // biome-ignore lint:
    } catch (e: any) {
      const error = e.message.split(":")[1].trim();
      let errorMessage = error.charAt(0).toUpperCase() + error.slice(1);
      if (errorMessage === "User not found") {
        errorMessage = "The email or password you entered is incorrect";
      }
      setErrorMsg(errorMessage);
      resetErrorMsg();
    }
  };

  const resetErrorMsg = () => {
    setTimeout(() => setErrorMsg(""), 2000);
  };

  useEffect(() => {
    const isSessionExpired = searchParams.get("sessionExpired");
    if (isSessionExpired && isSessionExpired === "true") {
      toast.error(t("login.session_expired") || "", {
        position: "bottom-center",
      });
      searchParams.delete("sessionExpired");
      setSearchParams(searchParams);
    }
    document.body.style.height = "100vh";
    return () => {
      document.body.style.height = "unset";
    };
  }, []);

  return (
    <div {...props} className={styles.form}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} aria-disabled={loginMutation.isPending}>
          <div className={styles.form__content}>
            {errorMsg !== "" && (
              <div className={styles.form__error}>
                <CircleAlert />
                {errorMsg}
              </div>
            )}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      errorClass={styles.form__errorInput}
                      className={styles.form__input}
                      error={form.formState.errors}
                      placeholder={t("login.email_placeholder")}
                      type="email"
                      autoCapitalize="none"
                      autoComplete="email"
                      autoCorrect="off"
                      disabled={loginMutation.isPending}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className={styles.form__password}>
                  <FormControl>
                    <Input
                      {...field}
                      errorClass={styles.form__errorInput}
                      className={`${styles.form__input} `}
                      placeholder={t("login.password_placeholder")}
                      error={form.formState.errors}
                      type={showPassword ? "text" : "password"}
                      autoCapitalize="none"
                      autoComplete="current-password"
                      autoCorrect="off"
                      disabled={loginMutation.isPending}
                    />
                  </FormControl>
                  <div onClick={() => setShowPassword(!showPassword)} className={styles.form__eyeIcon}>
                    <ShowIf condition={showPassword}>
                      <Eye />
                    </ShowIf>
                    <ShowIf condition={!showPassword}>
                      <EyeOff />
                    </ShowIf>
                  </div>
                </FormItem>
              )}
            />
            <div className={styles.form__forgotPassword}>
              <Link to={"/forgot-password"}>{t("login.forgot_password")}</Link>
            </div>
            <Button className={styles.form__button} disabled={loginMutation.isPending || !form.formState.isValid}>
              {loginMutation.isPending && <Icons.spinner />}
              {!loginMutation.isPending && t("login.login")}
            </Button>
            <div className={clsx(styles.login__divider, styles.divider)}>
              <hr className={styles.divider__line} />
              <span className={styles.divider__text}>or</span>
            </div>
            <div className={clsx(styles.login__sso, styles.sso)}>
              <button type="button" className={styles.sso__button} onClick={() => googleLogin()}>
                <img alt="google" className={styles.sso__image} src={GoogleLogo} />
                Continue with Google
              </button>
            </div>
            <div className={styles.login__registerPrompt}>
              <span>{t("login.dont_have_an_account")}</span>{" "}
              <Link
                to={`/register?redirectTo=${searchParams.get("redirectTo") && searchParams.get("redirectTo") !== "null" ? searchParams.get("redirectTo") : ""}`}
              >
                {t("login.sign_up")}
              </Link>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
