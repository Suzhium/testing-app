import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useDebounceCallback } from "usehooks-ts";

import zoraLogo from "@/assets/login/zora-logo.webp";
import { browserIdAtom, tokenAtom } from "@/atoms";
import { Email, Name, Password, Verify } from "@/components/register";
import ShowIf from "@/components/show-if";
import { useGuestLogin } from "@/hooks/use-guest-login";
import type { RegisterRequestSchema } from "@/models";
import { useUserCheckEmailMutation } from "@/query";
import { useCreateCredentiallMutation } from "@/query/auth/create-credential";
import { useUserRegisterV2Mutation } from "@/query/auth/register_v2";
import { useValidateCredentialMutation } from "@/query/auth/validate_credential";

import styles from "./register.module.scss";

export function Component() {
  const [step, setStep] = useState<number>(1);
  const [otpValue, setOtpValue] = useState<string>("");
  const otpRef = useRef({
    token: "",
    id: "",
  });
  const [registerData, setRegisterData] = useState<RegisterRequestSchema>({
    email: "",
    password: "",
    first_name: "",
  });
  const [emailMessage, setEmailMessage] = useState({
    message: "",
    severity: "",
  });

  const navigate = useNavigate();
  const register = useUserRegisterV2Mutation();
  const validateOtp = useValidateCredentialMutation();
  const checkEmail = useUserCheckEmailMutation();
  const resendOtp = useCreateCredentiallMutation();
  const guestLogin = useGuestLogin();
  const [, setToken] = useAtom(tokenAtom);
  const [browserId] = useAtom(browserIdAtom);
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  const handleChangeStep = async (newStep: number) => {
    if (newStep === 4) {
      await handleRegister();
    }
    setStep(newStep);
  };

  const handleRegister = async () => {
    const data = await register.mutateAsync({
      ...registerData,
    });
    otpRef.current = {
      token: data.data.token,
      id: data.data.id,
    };
  };

  const handleEmailChange = (email: string) => {
    setRegisterData({
      ...registerData,
      email,
    });
  };

  const handlePasswordChange = (password: string) => {
    setRegisterData({
      ...registerData,
      password,
    });
  };

  const handleFirstNameChange = (first_name: string) => {
    setRegisterData({
      ...registerData,
      first_name,
    });
  };

  useEffect(() => {
    debouncedEmailCheck();
  }, [registerData.email]);

  const handleSubmitOtp = async () => {
    try {
      const data = await validateOtp.mutateAsync({
        code: otpValue,
        id: otpRef.current.token,
      });

      if (data.data.is_valid) {
        setToken({
          accessToken: data.data.login_response.access_token,
          refreshToken: data.data.login_response.refresh_token,
          expiresAt: data.data.login_response.expires_at,
          issuedAt: data.data.login_response.issued_at,
          isAuthenticated: true,
          isInitialized: true,
          role: "user",
        });

        const redirectUrl = searchParams.get("redirectTo") || "/";
        const sourceUrl = searchParams.get("source") || "";
        const isFreeTrial = searchParams.get("ft") || "false";

        window.location.replace(`${redirectUrl}?source=${sourceUrl}&ft=${isFreeTrial}&ob=true`);

        toast.success(t("login.login_successful"), {
          style: {
            background: "white",
            border: "none",
          },
        });
      }
      // biome-ignore lint:
    } catch (e: any) {
      if (e.message === "invalid code") {
        toast.error("Invalid Verification Code", {
          style: {
            background: "white",
            border: "none",
          },
        });
      }
    }
  };

  const handleBackArrowClicked = () => {
    step === 1 ? navigate(-1) : handleChangeStep(step - 1);
  };

  useEffect(() => {
    handleGuestLogin();
  }, []);

  const handleGuestLogin = async () => {
    await guestLogin();
  };

  const checkEmailFormat = (email: string) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const handleCheckEmail = async () => {
    setEmailMessage({
      message: "",
      severity: "",
    });
    if (!registerData.email) {
      return;
    }
    if (!checkEmailFormat(registerData.email)) {
      setEmailMessage({
        message: t("register.email_format_invalid"),
        severity: "ERROR",
      });

      return;
    }

    try {
      await checkEmail.mutateAsync({
        email: registerData.email,
        browser_id: browserId,
      });
      setEmailMessage({
        message: t("register.email_success"),
        severity: "SUCCESS",
      });

      // biome-ignore lint:
    } catch (e: any) {
      if (e.message.includes("is not valid")) {
        setEmailMessage({
          message: t("register.sign_up_with_personal_email"),
          severity: "WARNING",
        });

        return;
      }
      setEmailMessage({
        message: e.message.charAt(0).toUpperCase() + e.message.slice(1),
        severity: "ERROR",
      });
    }
  };

  const handleResendOtp = async () => {
    try {
      const data = await resendOtp.mutateAsync({
        email: registerData.email,
        username: registerData.first_name,
        user_id: otpRef.current.id,
        type: "REGISTRATION_VERIFY_EMAIL_OTP",
      });
      otpRef.current = {
        token: data.data.credential_id,
        id: otpRef.current.id,
      };
      toast.success("Verification Code Sent", {
        style: {
          background: "white",
          border: "none",
        },
      });
    } catch (_e) {}
  };

  const debouncedEmailCheck = useDebounceCallback(handleCheckEmail, 500);

  return (
    <div className={styles.register}>
      <div className={styles.register__left}>
        <div className={styles.register__header}>
          <ArrowLeft onClick={handleBackArrowClicked} />
          <img src={zoraLogo} alt="zora logo" className={styles.register__logo} />
        </div>
        <ShowIf condition={step === 1}>
          <Email message={emailMessage} email={registerData.email} onEmailChange={handleEmailChange} onChangeStep={handleChangeStep} />
        </ShowIf>
        <ShowIf condition={step === 2}>
          <Suspense>
            <Password password={registerData.password} onPasswordChange={handlePasswordChange} onChangeStep={handleChangeStep} />
          </Suspense>
        </ShowIf>
        <ShowIf condition={step === 3}>
          <Suspense>
            <Name firstName={registerData.first_name} onNameChange={handleFirstNameChange} onChangeStep={handleChangeStep} />
          </Suspense>
        </ShowIf>
        <ShowIf condition={step === 4}>
          <Suspense>
            <Verify
              otpValue={otpValue}
              setOtpValue={(otp) => setOtpValue(otp)}
              onSubmitOtp={handleSubmitOtp}
              onResendOtp={handleResendOtp}
              email={registerData.email}
            />
          </Suspense>
        </ShowIf>
      </div>
      <div className={styles.register__right} />
    </div>
  );
}
