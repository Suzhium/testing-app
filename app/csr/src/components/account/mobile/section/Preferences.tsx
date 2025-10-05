import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
// import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { userAtom } from "@/atoms";
import { currencyAtom } from "@/atoms/country";
import { languageAtom } from "@/atoms/language";
import { type IUserUpdatePreferencesSchema, UserUpdatePreferencesSchema } from "@/models";
import { useUserGetProfileQuery } from "@/query";
import { useUpdateProfile } from "@/query/user/update-profile";

import { env } from "@env";
import styles from "./Preferences.module.scss";

const interestOptions = [
  { value: "MENS_HEALTH", label: `Men's Health` },
  {
    value: "FEMALE_WELLNESS_HORMONAL_HEALTH",
    label: "Female Wellness & Hormonal Health",
  },
  {
    value: "FERTILITY_FAMILY_PLANNING",
    label: "Fertility Health & Family Planning",
  },
  {
    value: "PREGNANCY_PARENTING",
    label: "Pregnancy & Parenting",
  },
  { value: "MENOPAUSE", label: "Menopause" },
];

interface interestMap {
  MENS_HEALTH: boolean;
  FEMALE_WELLNESS_HORMONAL_HEALTH: boolean;
  FERTILITY_FAMILY_PLANNING: boolean;
  PREGNANCY_PARENTING: boolean;
  MENOPAUSE: boolean;
  [key: string]: boolean;
}

export default function Preferences() {
  const [_currencies] = useAtom(currencyAtom);
  const [_language] = useAtom(languageAtom);
  const [profile, setProfile] = useAtom(userAtom);
  const [interests, setInterests] = useState<interestMap>({
    MENS_HEALTH: false,
    FEMALE_WELLNESS_HORMONAL_HEALTH: false,
    FERTILITY_FAMILY_PLANNING: false,
    PREGNANCY_PARENTING: false,
    MENOPAUSE: false,
  });
  // const [searchParams, setSearchParams] = useSearchParams();

  const updateProfile = useUpdateProfile();
  const getProfile = useUserGetProfileQuery();

  useEffect(() => {
    const interestsMap = {
      ...interests,
    };
    for (const interest of profile.interests) {
      interestsMap[interest] = true;
    }
    setInterests(interestsMap);
  }, []);

  const form = useForm<IUserUpdatePreferencesSchema>({
    resolver: zodResolver(UserUpdatePreferencesSchema),
    defaultValues: {
      language: profile.preferences.SELECTED_LANGUAGE,
      currency: profile.preferences.SELECTED_CURRENCY,
    },
  });

  const onSubmit = async (values: IUserUpdatePreferencesSchema) => {
    await updateProfile.mutateAsync({
      interests: Object.keys(interests).filter((interest) => interests[interest]),
      preferences: {
        SELECTED_LANGUAGE: values.language,
        SELECTED_CURRENCY: values.currency,
      },
    });
    const { data } = await getProfile.refetch();
    setProfile({
      createadAt: data?.data.created_at || "",
      dob: data?.data.dob || "",
      email: data?.data.email || "",
      firstName: data?.data.first_name || "",
      gender: data?.data.gender || "",
      id: data?.data.id || "",
      interests: data?.data.interests || [],
      profilePicture: data?.data.profile_picture || "",
      lastName: data?.data.last_name || "",
      phone: data?.data.phone || "",
      verified: data?.data.verified || false,
      isInitialized: true,
      phone_country_code: data?.data.phone_country_code.trim() || "",
      preferences: {
        SELECTED_COUNTRY: data?.data.preferences.SELECTED_COUNTRY || "",
        SELECTED_CURRENCY: data?.data.preferences.SELECTED_CURRENCY || "",
        SELECTED_LANGUAGE: data?.data.preferences.SELECTED_LANGUAGE || "",
        SELECTED_PHONE_COUNTRY_CODE: data?.data.preferences.SELECTED_PHONE_COUNTRY_CODE || "",
      },
    });
    toast.success("Personal details updated");
  };

  const closeSection = () => {
    // const newSearchParams = new URLSearchParams(searchParams);
    // newSearchParams.set("section", "");
    // setSearchParams(newSearchParams);

    window.location.replace(`${env.VITE_SSR_URL}/accounts?section=account_settings`);
  };

  return (
    <div className={styles.preferences}>
      <div className={styles.preferences__header}>
        <ArrowLeft onClick={closeSection} />
        <span>Preferences</span>
      </div>
      <div className={clsx(styles.preferences__interests, styles.interests)}>
        <span className={styles.interests__title}>Topics of Interests</span>
        <span className={styles.interests__description}>Stay informed about what matters to you.</span>
        <div className={styles.interests__choices}>
          {interestOptions.map((interest) => (
            <div key={interest.value} className={clsx(styles.interests__checkbox, styles.checkbox)}>
              <input
                onChange={(e) => {
                  setInterests({
                    ...interests,
                    [interest.value]: e.target.checked,
                  });
                }}
                id={interest.value}
                className={styles.checkbox__input}
                checked={interests[interest.value]}
                name={interest.value}
                type="checkbox"
              />
              <label className={styles.checkbox__label} htmlFor={interest.value}>
                {interest.label}
              </label>
            </div>
          ))}
        </div>
      </div>
      <form onSubmit={form.handleSubmit(onSubmit)} className={clsx(styles.preferences__form, styles.form)}>
        {/* FEATURE NOT YET USED */}
        {/* <Controller
          name="currency"
          control={form.control}
          render={({ field }) => (
            <div className={styles.form__section}>
              <label htmlFor="currency">Currency</label>
              <Select
                ref={field.ref}
                name="currency"
                options={currencies}
                value={currencies.find((currency) => currency.value === profile.preferences.SELECTED_CURRENCY)}
                classNames={{
                  placeholder: () => `${styles.form__selectPlaceholder}`,
                  control: () => `${styles.form__select} ${styles.form__selectContainer}`,
                  valueContainer: () => `${styles.form__select} ${styles.form__gender}`,
                  indicatorsContainer: () => `${styles.form__select} ${styles.form__gender}`,
                }}
                components={{
                  IndicatorSeparator: () => null,
                }}
                placeholder={'Currency'}
                isClearable={false}
                isSearchable={false}
              />
            </div>
          )}
        />
        <Controller
          name="language"
          control={form.control}
          render={({ field }) => (
            <div className={styles.form__section}>
              <label htmlFor="language">Language</label>
              <Select
                ref={field.ref}
                name="language"
                options={language}
                value={language.find((lang) => lang.value === profile.preferences.SELECTED_LANGUAGE)}
                classNames={{
                  placeholder: () => `${styles.form__selectPlaceholder}`,
                  control: () => `${styles.form__select} ${styles.form__selectContainer}`,
                  valueContainer: () => `${styles.form__select} ${styles.form__gender}`,
                  indicatorsContainer: () => `${styles.form__select} ${styles.form__gender}`,
                }}
                components={{
                  IndicatorSeparator: () => null,
                }}
                placeholder={'Language'}
                isClearable={false}
                isSearchable={false}
              />
            </div>
          )}
        /> */}
        <div className={styles.form__footer}>
          <button type="submit">Save Changes</button>
        </div>
      </form>
    </div>
  );
}
