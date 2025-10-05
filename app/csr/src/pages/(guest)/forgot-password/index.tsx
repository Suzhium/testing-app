import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import zoraLogo from "@/assets/login/zora-logo.webp";
import ShowIf from "@/components/show-if";
import { useForgotPassword } from "@/query/auth/forgot-password";

import styles from "./forgotPassword.module.scss";

export function Component() {
  const [email, setEmail] = useState<string>("");
  const [isEmailSent, setIsEmailSent] = useState<boolean>(false);
  const [countDown, setCountDown] = useState<number>(0);
  const forgotPassword = useForgotPassword();

  useEffect(() => {
    if (isEmailSent) {
      countDown > 0 && setTimeout(() => setCountDown(countDown - 1), 1000);
    }
  }, [countDown]);

  const handleSubmit = async () => {
    await forgotPassword.mutateAsync({ email });
    setIsEmailSent(true);
    setCountDown(60);
  };
  return (
    <div className={styles.forgotPassword}>
      <div className={styles.forgotPassword__left}>
        <div className={styles.forgotPassword__header}>
          <Link to="/login">
            <ArrowLeft />
          </Link>
          <img className={styles.forgotPassword__logo} src={zoraLogo} alt="zora logo" />
        </div>
        <div className={styles.forgotPassword__container}>
          <ShowIf condition={!isEmailSent}>
            <span className={styles.forgotPassword__title}>Reset Password</span>
            <span className={styles.forgotPassword__description}>
              Enter the email address you used to register with. We will email you the password reset link to reset your password.
            </span>
            <input placeholder="Email" className={styles.forgotPassword__input} value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="button" onClick={handleSubmit} className={styles.forgotPassword__button}>
              Send Reset Link
            </button>
          </ShowIf>
          <ShowIf condition={!!isEmailSent}>
            <span className={styles.forgotPassword__title}>Check your email</span>
            <span className={styles.forgotPassword__description}>
              We have sent the password reset link to your email at
              <span>{` ${email}`}</span>.
            </span>
            <span className={styles.forgotPassword__description}>
              If it does not show up soon, check your spam folder. We sent it from the email address <span>no-reply@zorahealth.com</span>.
            </span>
            <button type="button" disabled={countDown > 0} onClick={handleSubmit} className={styles.forgotPassword__resendButton}>
              {countDown > 0 && `(${countDown}s)`} Resend Reset Link
            </button>
          </ShowIf>
        </div>
      </div>
      <div className={styles.forgotPassword__right} />
    </div>
  );
}
