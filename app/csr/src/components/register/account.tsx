import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useAtom } from "jotai";
import { AlertTriangle, CheckCircle, CircleAlert, CircleCheck, Eye, EyeOff } from "lucide-react";
import { type ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useDebounceCallback } from "usehooks-ts";
import { v4 as uuidv4, v7 as uuidv7 } from "uuid";

import { registerAtom } from "@/atoms";
import { Button } from "@/components/common/button";
import { Form, FormControl, FormField, FormItem } from "@/components/common/form";
import { Input } from "@/components/common/input";
import ShowIf from "@/components/show-if";
import type { IRegisterAccount } from "@/models";
import { RegisterAccountSchema } from "@/models";
import { useUserCheckEmailMutation } from "@/query";

import styles from "./account.module.scss";

interface showPasswordFields {
  password: boolean;
  confirmPassword: boolean;
}

interface errorMessage {
  email: {
    text: string;
    severity: string;
  };
  confirmPassword: string;
}

export default function Account({
  onChangeStep,
}: {
  onChangeStep: () => void;
}) {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState<showPasswordFields>({
    password: false,
    confirmPassword: false,
  });
  const [inputMessage, setInputMessage] = useState<errorMessage>({
    email: {
      severity: "",
      text: "",
    },
    confirmPassword: "",
  });
  const fetchCheckEmail = useUserCheckEmailMutation();
  const [browserID, setBrowserID] = useState<string>("");
  const [registerData, setRegisterData] = useAtom(registerAtom);
  const form = useForm<IRegisterAccount>({
    resolver: zodResolver(RegisterAccountSchema),
  });

  useEffect(() => {
    setBrowserID(`${uuidv4()}-${uuidv7()}`);
  }, []);

  form.watch("email");
  form.watch("password");
  form.watch("confirm_password");

  const checkEmail = async (email: string) => {
    setInputMessage({
      ...inputMessage,
      email: {
        text: "",
        severity: "",
      },
    });
    if (email === "") {
      return;
    }
    if (!checkEmailFormat(email)) {
      setInputMessage({
        ...inputMessage,
        email: {
          text: t("register.email_format_invalid"),
          severity: "ERROR",
        },
      });
      return;
    }

    try {
      await fetchCheckEmail.mutateAsync({
        email: email,
        browser_id: browserID,
      });
      setInputMessage({
        ...inputMessage,
        email: {
          text: t("register.email_success"),
          severity: "SUCCESS",
        },
      });
      // biome-ignore lint:
    } catch (e: any) {
      if (e.message.includes("is not valid")) {
        setInputMessage({
          ...inputMessage,
          email: {
            text: t("register.sign_up_with_personal_email"),
            severity: "WARNING",
          },
        });
        return;
      }
      setInputMessage({
        ...inputMessage,
        email: {
          text: e.message.charAt(0).toUpperCase() + e.message.slice(1),
          severity: "ERROR",
        },
      });
    }
  };

  const checkEmailFormat = (email: string) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const checkCase = () => {
    return /[A-Z]/.test(form.getValues("password")) && /[a-z]/.test(form.getValues("password"));
  };

  const checkNumerical = () => {
    return /[0-9]/.test(form.getValues("password"));
  };

  const checkSymbols = () => {
    return /[`!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?~ ]/.test(form.getValues("password"));
  };

  const checkLength = () => {
    return form.getValues("password").length >= 8;
  };

  const isPasswordValid = () => {
    return checkCase() && checkLength() && checkSymbols() && checkNumerical();
  };
  const onSubmit = (values: IRegisterAccount) => {
    setRegisterData({
      ...registerData,
      ...values,
    });
    onChangeStep();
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

  const isPasswordsMatch = () => {
    return form.getValues("password") === form.getValues("confirm_password");
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    form.setValue("email", e.target.value);
    debouncedEmailCheck(e.target.value);
  };

  const isFormValid = () => {
    return form.formState.isValid && isPasswordsMatch() && isPasswordValid() && inputMessage.email.severity !== "ERROR";
  };

  const debouncedEmailCheck = useDebounceCallback(checkEmail, 500);

  return (
    <div className={styles.account}>
      <p className={styles.account__welcomeText}>{t("register.create_your_account")}</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className={styles.account__content}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      onChange={handleEmailChange}
                      errorClass={styles.account__errorInput}
                      className={styles.account__input}
                      error={form.formState.errors}
                      placeholder={t("register.email_placeholder")}
                      type="email"
                      autoCapitalize="none"
                      autoComplete="email"
                      autoCorrect="off"
                    />
                  </FormControl>
                  <ShowIf condition={inputMessage.email.severity === "ERROR"}>
                    <div className={styles.account__error}>
                      <CircleAlert />
                      {inputMessage.email.text}
                    </div>
                  </ShowIf>
                  <ShowIf condition={inputMessage.email.severity === "WARNING"}>
                    <div className={styles.account__warning}>
                      <AlertTriangle />
                      {inputMessage.email.text}
                    </div>
                  </ShowIf>
                  <ShowIf condition={inputMessage.email.severity === "SUCCESS"}>
                    <div className={styles.account__success}>
                      <CheckCircle />
                      {inputMessage.email.text}
                    </div>
                  </ShowIf>
                </FormItem>
              )}
            />
            <div>
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className={styles.account__password}>
                    <FormControl>
                      <Input
                        {...field}
                        errorClass={styles.account__errorInput}
                        className={`${styles.account__input} `}
                        placeholder={t("register.password_placeholder")}
                        error={form.formState.errors}
                        type={showPassword.password ? "text" : "password"}
                        autoCapitalize="none"
                        autoComplete="current-password"
                        autoCorrect="off"
                      />
                    </FormControl>
                    <div
                      onClick={() =>
                        setShowPassword({
                          ...showPassword,
                          password: !showPassword.password,
                        })
                      }
                      className={styles.account__eyeIcon}
                    >
                      <ShowIf condition={showPassword.password}>
                        <Eye />
                      </ShowIf>
                      <ShowIf condition={!showPassword.password}>
                        <EyeOff />
                      </ShowIf>
                    </div>
                  </FormItem>
                )}
              />
              {!!form.getValues("password") && !isPasswordValid() && (
                <div className={styles.account__requirements}>
                  <span>{t("register.password_contain")}</span>
                  {passwordRequirements.map((requirement) => (
                    <span key={requirement.text} className={clsx(requirement.validation() && styles.account__requirements_active)}>
                      <CircleCheck /> {requirement.text}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <FormField
              control={form.control}
              name="confirm_password"
              render={({ field }) => (
                <FormItem className={styles.account__password}>
                  <FormControl>
                    <Input
                      {...field}
                      errorClass={styles.account__errorInput}
                      className={`${styles.account__input} `}
                      placeholder={t("register.confirm_password_placeholder")}
                      error={form.formState.errors}
                      type={showPassword.confirmPassword ? "text" : "password"}
                      autoCapitalize="none"
                      autoComplete="current-password"
                      autoCorrect="off"
                    />
                  </FormControl>
                  <div
                    onClick={() =>
                      setShowPassword({
                        ...showPassword,
                        confirmPassword: !showPassword.confirmPassword,
                      })
                    }
                    className={styles.account__eyeIcon}
                  >
                    <ShowIf condition={showPassword.confirmPassword}>
                      <Eye />
                    </ShowIf>
                    <ShowIf condition={!showPassword.confirmPassword}>
                      <EyeOff />
                    </ShowIf>
                  </div>
                  {form.getValues("confirm_password") && !isPasswordsMatch() && (
                    <div className={styles.account__error}>
                      <CircleAlert />
                      Passwords do not match
                    </div>
                  )}
                </FormItem>
              )}
            />
            <Button disabled={!isFormValid()} className={styles.account__button}>
              {t("register.continue")}
            </Button>
            <div className={styles.account__registerPrompt}>
              <span>{t("register.already_have_account")}</span>
              <Link to={"/login"}>{t("register.login")}</Link>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
