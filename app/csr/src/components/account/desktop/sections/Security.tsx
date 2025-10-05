import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { CircleCheck, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Modal from "react-modal";
import { toast } from "sonner";

import { ChangePasswordSchema } from "@/models";
import type { IChangePassword } from "@/models";
import { useChangePassword } from "@/query/auth/change-password";

import DeleteAccountModal from "./DeleteAccountModal";
import styles from "./Security.module.scss";

export default function Security() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState({
    confirm_password: false,
    current_password: false,
    new_password: false,
  });
  const { t } = useTranslation();

  const changePassword = useChangePassword();

  const form = useForm<IChangePassword>({
    resolver: zodResolver(ChangePasswordSchema),
  });

  form.watch("new_password");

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
        toast.error("Password entered is incorrect", {
          position: "bottom-left",
        });
        return;
      }
      toast.error("Something went wrong, please try again", {
        position: "bottom-left",
      });
    }
  };

  return (
    <div className={styles.security}>
      <Modal
        style={{
          content: {
            height: "fit-content",
            width: "420px",
            top: "25%",
            left: "35%",
          },
        }}
        isOpen={showModal}
      >
        <DeleteAccountModal onCloseModal={() => setShowModal(false)} />
      </Modal>
      <span className={styles.security__title}>Password and Security</span>
      <form onSubmit={form.handleSubmit(onSubmit)} className={clsx(styles.security__form, styles.form)}>
        <span className={styles.form__title}>Change Password</span>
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
        <button disabled={!isPasswordValid()} type="submit" className={styles.form__button}>
          Save Changes
        </button>
      </form>
      <div className={clsx(styles.security__delete, styles.delete)}>
        <div className={styles.delete__text}>
          <span className={styles.delete__title}>Delete Your Account</span>
          <span className={styles.delete__description}>Permanently delete your Zora Health account</span>
        </div>
        <button onClick={() => setShowModal(true)} type="button" className={styles.delete__button}>
          Delete
        </button>
      </div>
    </div>
  );
}
