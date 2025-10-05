import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useAtom } from "jotai";
import moment from "moment";
import { type ChangeEvent, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { PatternFormat } from "react-number-format";
import Select from "react-select";

import { registerAtom } from "@/atoms";
import { countryAtom, countryCodeAtom } from "@/atoms/country";
import { Form, FormControl, FormField, FormItem } from "@/components/common/form";
import { Input } from "@/components/common/input";
import { type iPhoneNumberCodes, phoneNumberMap } from "@/lib/phone-number";
import { RegisterProfileSchema } from "@/models";
import type { IRegisterProfile } from "@/models";

import "react-day-picker/dist/style.css";

import ShowIf from "../show-if";
import styles from "./profile.module.scss";

const genderOptions = [
  { value: "Male", label: "Male" },
  {
    value: "Female",
    label: "Female",
  },
  {
    value: "Prefer not to say",
    label: "Prefer not to say",
  },
];

interface ProfileProps {
  onNextStep: () => void;
  defaultCountry: {
    country: string;
    country_code: string;
  };
}
export default function profile({ onNextStep, defaultCountry }: ProfileProps) {
  const calendarMenu = useRef<HTMLSpanElement>(null);

  const { t } = useTranslation();
  const form = useForm<IRegisterProfile>({
    resolver: zodResolver(RegisterProfileSchema),
    defaultValues: {
      country: defaultCountry.country,
      phone_country_code: defaultCountry.country_code as iPhoneNumberCodes,
    },
  });
  form.watch();

  const [registerData, setRegisterData] = useAtom(registerAtom);
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [countries] = useAtom(countryAtom);
  const [countryCodes] = useAtom(countryCodeAtom);
  const [isDobFocus, setIsDobFocus] = useState<boolean>(false);
  const [dobError, setDobError] = useState<string>("");

  const onSubmit = async (values: IRegisterProfile) => {
    setRegisterData({
      ...registerData,
      ...values,
    });
    onNextStep();
  };

  const isFormValid = () =>
    form.getValues("first_name") &&
    form.getValues("last_name") &&
    form.getValues("gender") &&
    form.getValues("dob") &&
    form.getValues("country") &&
    form.getValues("phone_country_code") &&
    form.getValues("phone_number") &&
    !dobError;

  const closeCalendar = (e: Event) => {
    if (e.target && showCalendar && !calendarMenu.current?.contains(e.target as Node)) {
      setShowCalendar(!showCalendar);
    }
  };

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length > phoneNumberMap[form.getValues("phone_country_code")] && value.length > form.getValues("phone_number").length) {
      return;
    }
    form.setValue("phone_number", value);
  };

  const isDobValid = () => {
    const formattedDate = moment(form.getValues("dob"), "DD/MM/YYYY", true);
    if (!formattedDate.isValid()) {
      setDobError("Please enter a valid date");
      return false;
    }

    const age = moment().diff(formattedDate, "years");
    if (age < 18) {
      setDobError("You must be 18 years or older to register");
      return false;
    }

    setDobError("");
    return true;
  };

  document.addEventListener("mousedown", closeCalendar);

  return (
    <div className={styles.profile}>
      <p className={styles.profile__title}>{t("register.tell_us_about")}</p>
      <Form {...form}>
        <form className={clsx(styles.profile__form, styles.form)} onSubmit={form.handleSubmit(onSubmit)}>
          <div className={styles.form__group}>
            <FormField
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      name="first_name"
                      error={form.formState.errors}
                      placeholder={t("register.first_name")}
                      className={styles.form__input}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="last_name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      name="last_name"
                      error={form.formState.errors}
                      placeholder={t("register.last_name")}
                      className={styles.form__input}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <div className={styles.form__group}>
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select
                      ref={field.ref}
                      name="gender"
                      value={genderOptions.find((gender) => gender.value === field.value)}
                      options={genderOptions}
                      classNames={{
                        control: () => `${styles.form__select} ${styles.form__gender}`,
                      }}
                      components={{
                        IndicatorSeparator: () => null,
                      }}
                      styles={{
                        menu: (baseStyles) => ({
                          ...baseStyles,
                          zIndex: 3,
                        }),
                      }}
                      onChange={(data) => field.onChange(data?.value)}
                      placeholder={t("register.gender")}
                      isClearable={false}
                      isSearchable={false}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dob"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <PatternFormat
                      {...field}
                      onFocus={() => setIsDobFocus(true)}
                      onBlur={() => setIsDobFocus(false)}
                      placeholder={isDobFocus ? "DD/MM/YYYY" : t("register.date_of_birth")}
                      className={styles.form__input}
                      onChange={(e) => {
                        form.setValue("dob", e.target.value);
                        isDobValid();
                      }}
                      value={form.getValues("dob")}
                      format="##/##/####"
                    />
                  </FormControl>
                  <span className={styles.form__error}>{dobError}</span>
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className={styles.form__countryField}>
                <ShowIf condition={!!field.value}>
                  <span className={styles.form__countryFieldLabel}>Country of Residence</span>
                </ShowIf>
                <FormControl>
                  <Select
                    ref={field.ref}
                    name="country"
                    value={countries.find((country) => country.value === field.value)}
                    options={countries}
                    classNames={{
                      control: () => `${styles.form__select} ${styles.form__country}`,
                      singleValue: () => `${styles.form__countryValue}`,
                    }}
                    components={{
                      IndicatorSeparator: () => null,
                    }}
                    onChange={(data) => field.onChange(data?.value)}
                    placeholder={t("register.country")}
                    isClearable={false}
                    isSearchable={false}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <div className={styles.form__phoneGroup}>
            <FormField
              control={form.control}
              name="phone_country_code"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select
                      ref={field.ref}
                      name="phone_country_code"
                      value={countryCodes.find((countryCode) => countryCode.value === field.value)}
                      options={countryCodes}
                      classNames={{
                        singleValue: () => `${styles.form__selectPlaceholder}`,
                        placeholder: () => `${styles.form__selectPlaceholder}`,
                        control: () => `${styles.form__select} ${styles.form__countryCode}`,
                        valueContainer: () => `${styles.form__countryCode}`,
                        indicatorsContainer: () => `${styles.form__countryCode} ${styles.form__indicator}`,
                      }}
                      components={{
                        IndicatorSeparator: () => null,
                      }}
                      onChange={(data) => field.onChange(data?.value)}
                      placeholder={t("register.country_code")}
                      isClearable={false}
                      isSearchable={false}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone_number"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      onChange={handlePhoneNumberChange}
                      name="phone_number"
                      error={form.formState.errors}
                      placeholder={t("register.phone_number")}
                      className={styles.form__input}
                      type="number"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <span className={styles.form__phoneNotes}>We'll use this information to send you essential updates about your appointments.</span>
          <button type="submit" disabled={!isFormValid()} className={styles.form__button}>
            {t("register.next")}
          </button>
        </form>
      </Form>
    </div>
  );
}
