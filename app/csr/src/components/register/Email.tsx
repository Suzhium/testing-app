import clsx from "clsx";
import { AlertTriangle, CheckCircle, CircleAlert } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import GoogleLogo from "@/assets/sso/Google.svg";
import { useGoogleSSoLogin } from "@/hooks/use-google-sso-login";

import ShowIf from "../show-if";
import styles from "./Email.module.scss";

interface registerProps {
  onChangeStep: (newStep: number) => void;
  email: string;
  message: {
    message: string;
    severity: string;
  };
  onEmailChange: (email: string) => void;
}

export default function Email({ onChangeStep, email, onEmailChange, message }: registerProps) {
  const googleLogin = useGoogleSSoLogin();
  const [searchParams] = useSearchParams();

  return (
    <div className={styles.email}>
      <div className={styles.email__container}>
        <span className={styles.email__title}>Create Account</span>
        <input value={email} onChange={(e) => onEmailChange(e.target.value)} className={styles.email__input} placeholder="Email" />
        <ShowIf condition={!!message.message}>
          <div
            className={clsx(
              styles.email__message,
              message.severity === "SUCCESS" && styles.email__success,
              message.severity === "WARNING" && styles.email__warning,
              message.severity === "ERROR" && styles.email__error,
            )}
          >
            <ShowIf condition={message.severity === "SUCCESS"}>
              <CheckCircle />
            </ShowIf>
            <ShowIf condition={message.severity === "ERROR"}>
              <CircleAlert />
            </ShowIf>
            <ShowIf condition={message.severity === "WARNING"}>
              <AlertTriangle />
            </ShowIf>
            <span>{message.message}</span>
          </div>
        </ShowIf>
        <button
          type="submit"
          className={styles.email__continueButton}
          onClick={() => onChangeStep(2)}
          disabled={!email || message.severity === "ERROR"}
        >
          Continue
        </button>
        <div className={clsx(styles.email__divider, styles.divider)}>
          <hr className={styles.divider__line} />
          <span className={styles.divider__text}>or</span>
        </div>
        <div className={clsx(styles.email__sso, styles.sso)}>
          <button onClick={googleLogin} type="button" className={styles.sso__button}>
            <img alt="google" className={styles.sso__image} src={GoogleLogo} />
            Continue with Google
          </button>
        </div>
        <span className={styles.email__account}>
          Already have an account?{" "}
          <Link
            className={styles.email__login}
            to={`/login?redirectTo=${searchParams.get("redirectTo") && searchParams.get("redirectTo") !== "null" ? searchParams.get("redirectTo") : ""}`}
          >
            Log In
          </Link>
        </span>
      </div>
    </div>
  );
}
