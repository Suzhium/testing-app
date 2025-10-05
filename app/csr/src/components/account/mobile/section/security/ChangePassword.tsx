import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { ArrowLeft, CircleAlert, CircleCheck, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { ChangePasswordSchema, type IChangePassword } from "@/models";
import { useChangePassword } from "@/query/auth/change-password";

import styles from "./ChangePassword.module.scss";

export default function ChangePassword({
  onCloseModal,
}: {
  onCloseModal: () => void;
}) {
  const { t } = useTranslation();
  const changePassword = useChangePassword();
  const [showPassword, setShowPassword] = useState({
    confirm_password: false,
    current_password: false,
    new_password: false,
  });

  const [formError, setFormError] = useState<string>("");

  const form = useForm<IChangePassword>({
    resolver: zodResolver(ChangePasswordSchema),
  });
  form.watch("new_password");
  form.watch("current_password");
  form.watch("confirm_password");

  const checkCase = () => {
    return /[A-Z]/.test(form.getValues("new_password")) && /[a-z]/.test(form.getValues("new_password"));
  };

  const checkNumerical = () => {
    return /[0-9]/.test(form.getValues("new_password"));
  };

  const checkSymbols = () => {
    return /[`!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?~ ]/.test(form.getValues("new_password"));
  };

  const checkLength = () => {
    return form.getValues("new_password").length >= 8;
  };

  const isPasswordValid = () => {
    return checkCase() && checkLength() && checkSymbols() && checkNumerical();
  };

  const isPasswordMatch = () => {
    return form.getValues("new_password") === form.getValues("confirm_password");
  };

  const isFormValid = () => {
    return isPasswordValid() && form.getValues("current_password") && isPasswordMatch();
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

  const onSubmit = async (values: IChangePassword) => {
    try {
      await changePassword.mutateAsync(values);
      toast.success("Password Changed");
      // biome-ignore lint:
    } catch (e: any) {
      if (e.message === "current password is incorrect") {
        setFormError("Password entered is incorrect");
        return;
      }
      toast.error("Something went wrong, please try again", {
        position: "bottom-left",
      });
    }
  };

  return (
    <div className={styles.changePassword}>
      <div className={styles.changePassword__header}>
        <ArrowLeft onClick={onCloseModal} />
        <span>Change Password</span>
      </div>
      <form onSubmit={form.handleSubmit(onSubmit)} className={clsx(styles.changePassword__form, styles.form)}>
        <Controller
          name="current_password"
          control={form.control}
          render={({ field }) => (
            <div className={clsx(styles.form__input, form.getValues("current_password") && styles.form__input__filled)}>
              <input type={showPassword.current_password ? "text" : "password"} {...field} />
              <label htmlFor="current_password">Current Password</label>
              <span
                className={styles.form__eye}
                onClick={() =>
                  setShowPassword({
                    ...showPassword,
                    current_password: !showPassword.current_password,
                  })
                }
              >
                {showPassword.current_password ? <Eye /> : <EyeOff />}
              </span>
            </div>
          )}
        />
        {!!formError && (
          <div className={styles.form__error}>
            <CircleAlert />
            {formError}
          </div>
        )}
        <Controller
          name="new_password"
          control={form.control}
          render={({ field }) => (
            <div className={clsx(styles.form__input, form.getValues("new_password") && styles.form__input__filled)}>
              <input type={showPassword.new_password ? "text" : "password"} {...field} />
              <label htmlFor="new_password">New Password</label>
              <span
                className={styles.form__eye}
                onClick={() =>
                  setShowPassword({
                    ...showPassword,
                    new_password: !showPassword.new_password,
                  })
                }
              >
                {showPassword.new_password ? <Eye /> : <EyeOff />}
              </span>
            </div>
          )}
        />
        {!!form.getValues("new_password") && !isPasswordValid() && (
          <div className={styles.form__requirements}>
            <span>{t("register.password_contain")}</span>
            {passwordRequirements.map((requirement) => (
              <span key={requirement.text} className={clsx(requirement.validation() && styles.form__requirements_active)}>
                <CircleCheck /> {requirement.text}
              </span>
            ))}
          </div>
        )}
        <Controller
          name="confirm_password"
          control={form.control}
          render={({ field }) => (
            <div className={clsx(styles.form__input, form.getValues("confirm_password") && styles.form__input__filled)}>
              <input type={showPassword.confirm_password ? "text" : "password"} {...field} />
              <label htmlFor="confirm_password">Confirm Password</label>
              <span
                className={styles.form__eye}
                onClick={() =>
                  setShowPassword({
                    ...showPassword,
                    confirm_password: !showPassword.confirm_password,
                  })
                }
              >
                {showPassword.confirm_password ? <Eye /> : <EyeOff />}
              </span>
            </div>
          )}
        />
        {form.getValues("confirm_password") && !isPasswordMatch() && (
          <div className={styles.form__error}>
            <CircleAlert />
            Passwords do not match
          </div>
        )}
        <button disabled={!isFormValid()} type="submit" className={styles.form__button}>
          Save Changes
        </button>
      </form>
    </div>
  );
}
