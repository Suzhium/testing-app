import clsx from "clsx";
import { ArrowLeft, CircleCheck, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import zoraLogo from "@/assets/login/zora-logo.webp";
import { useResetPassword } from "@/query/auth/reset-password";

import styles from "./resetPassword.module.scss";

export function Component() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  const resetPassword = useResetPassword();
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const checkCase = () => {
    return /[A-Z]/.test(password) && /[a-z]/.test(password);
  };

  const checkNumerical = () => {
    return /[0-9]/.test(password);
  };

  const checkSymbols = () => {
    return /[`!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?~ ]/.test(password);
  };

  const checkLength = () => {
    return password.length >= 8;
  };

  const isPasswordValid = () => {
    return checkCase() && checkLength() && checkSymbols() && checkNumerical();
  };

  const passwordRequirements = [
    {
      text: t("register.eight_characters"),
      validation: checkLength,
    },
    {
      text: t("register.upper_lower_case"),
      validation: checkCase,
    },
    {
      text: t("register.one_digit"),
      validation: checkNumerical,
    },
    {
      text: t("register.one_special_character"),
      validation: checkSymbols,
    },
  ];
  const isFormValid = isPasswordValid() && password === confirmPassword;
  const isResetPassword = (searchParams.get("type") || "") !== "set";
  const handleSubmit = async () => {
    try {
      await resetPassword.mutateAsync({
        password,
        confirm_password: confirmPassword,
        token: searchParams.get("token") || "",
      });
      toast.success("Password Reset!");
      navigate("/login");
    } catch (_e) {
      toast.error("Something went wrong, please try again.");
    }
  };
  return (
    <div className={styles.resetPassword}>
      <div className={styles.resetPassword__left}>
        <div className={styles.resetPassword__header}>
          <Link to="/login">
            <ArrowLeft />
          </Link>
          <img className={styles.resetPassword__logo} src={zoraLogo} alt="zora logo" />
        </div>
        <div className={styles.resetPassword__container}>
          <span className={styles.resetPassword__title}>Set new password</span>
          <span className={styles.resetPassword__description}>Almost done. Enter your new password and you’re good to go.</span>
          <div className={styles.resetPassword__inputGroup}>
            <input
              placeholder="New Password"
              className={styles.resetPassword__input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword.password ? "text" : "password"}
            />
            <span
              onClick={() =>
                setShowPassword({
                  ...showPassword,
                  password: !showPassword.password,
                })
              }
              className={styles.resetPassword__eye}
            >
              {showPassword.password ? <Eye /> : <EyeOff />}
            </span>
          </div>
          {!!password && !isPasswordValid() && (
            <div className={styles.resetPassword__requirements}>
              <span>{t("register.password_contain")}</span>
              {passwordRequirements.map((requirement) => (
                <span key={requirement.text} className={clsx(requirement.validation() && styles.resetPassword__requirements_active)}>
                  <CircleCheck /> {requirement.text}
                </span>
              ))}
            </div>
          )}
          <div className={styles.resetPassword__inputGroup}>
            <input
              className={styles.resetPassword__input}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type={showPassword.confirmPassword ? "text" : "password"}
            />
            <span
              onClick={() =>
                setShowPassword({
                  ...showPassword,
                  confirmPassword: !showPassword.confirmPassword,
                })
              }
              className={styles.resetPassword__eye}
            >
              {showPassword.confirmPassword ? <Eye /> : <EyeOff />}
            </span>
          </div>
          <button type="submit" disabled={!isFormValid} onClick={handleSubmit} className={styles.resetPassword__button}>
            {isResetPassword ? "Reset Password" : "Set Password"}
          </button>
        </div>
      </div>
      <div className={styles.resetPassword__right} />
    </div>
  );
}
