import clsx from "clsx";
import { CircleAlert, CircleCheck, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import ShowIf from "../show-if";
import styles from "./Password.module.scss";

interface passwordProps {
  onChangeStep: (newStep: number) => void;
  password: string;
  onPasswordChange: (password: string) => void;
}

export default function Password({ onChangeStep, password, onPasswordChange }: passwordProps) {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [confirmPassword, setConfirmPassword] = useState<string>("");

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

  const isPasswordValid = () => {
    return checkCase() && checkLength() && checkSymbols() && checkNumerical();
  };

  return (
    <div className={styles.password}>
      <div className={styles.password__container}>
        <span className={styles.password__title}>Create a password</span>
        <div className={styles.password__group}>
          <input
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            className={styles.password__input}
            placeholder="Password"
            type={!showPassword.password ? "password" : "text"}
          />
          <ShowIf condition={!!password && !isPasswordValid()}>
            <div className={styles.password__requirements}>
              <span>{t("register.password_contain")}</span>
              {passwordRequirements.map((requirement) => (
                <span key={requirement.text} className={clsx(requirement.validation() && styles.password__requirements_active)}>
                  <CircleCheck /> {requirement.text}
                </span>
              ))}
            </div>
          </ShowIf>
          <div
            onClick={() =>
              setShowPassword({
                ...showPassword,
                password: !showPassword.password,
              })
            }
            className={styles.password__eye}
          >
            {showPassword.password ? <Eye /> : <EyeOff />}
          </div>
        </div>
        <div className={styles.password__group}>
          <input
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={styles.password__input}
            placeholder="Confirm Password"
            type={!showPassword.confirmPassword ? "password" : "text"}
          />
          <div
            onClick={() =>
              setShowPassword({
                ...showPassword,
                confirmPassword: !showPassword.confirmPassword,
              })
            }
            className={styles.password__eye}
          >
            {showPassword.confirmPassword ? <Eye /> : <EyeOff />}
          </div>
        </div>
        <ShowIf condition={!!confirmPassword && confirmPassword !== password}>
          <div className={styles.password__error}>
            <CircleAlert />
            Passwords do not match
          </div>
        </ShowIf>
        <button
          disabled={!password || !confirmPassword || !isPasswordValid || confirmPassword !== password}
          onClick={() => onChangeStep(3)}
          type="submit"
          className={styles.password__continueButton}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
