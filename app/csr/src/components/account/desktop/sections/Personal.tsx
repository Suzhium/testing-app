import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useAtom } from "jotai";
import type { ChangeEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { toast } from "sonner";
import type { z } from "zod";

import { shopAtom, userAtom } from "@/atoms";
import { addressAtom } from "@/atoms/address";
import { type ICountryCurrencyAtom } from "@/atoms/country";
import { type iPhoneNumberCodes, phoneNumberMap } from "@/lib/phone-number";
import type { IUserUpdatePersonalDetailsSchema } from "@/models";
import { UserUpdatePersonalDetailsSchema } from "@/models";
import { usePaymentGetCurrentCartQuery, usePaymentGetProductQuery, usePaymentGetShopPolicyQuery, useUserGetProfileQuery } from "@/query";
import { useGetAddress } from "@/query/address/get-address";
import { useUpdateProfile } from "@/query/user/update-profile";

import allCountries from "@/lib/all-countries";
import styles from "./Personal.module.scss";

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

export default function Personal() {
  // State
  const [profile, setProfile] = useAtom(userAtom);
  const [, setShop] = useAtom(shopAtom);
  const [, setAddresses] = useAtom(addressAtom);

  // Query
  const updateProfile = useUpdateProfile();
  const getProfile = useUserGetProfileQuery();
  const getAddresses = useGetAddress();
  const paymentGetCurrentCartQuery = usePaymentGetCurrentCartQuery({
    enabled: false,
  });
  const paymentGetProductQuery = usePaymentGetProductQuery();
  const getShopPolicyQuery = usePaymentGetShopPolicyQuery();

  const countryCodes: ICountryCurrencyAtom[] = allCountries.map((country) => ({
    value: country.phone_code,
    label: `${country.name} (+${country.phone_code})`,
  }));

  // Form
  const form = useForm<IUserUpdatePersonalDetailsSchema>({
    resolver: zodResolver(UserUpdatePersonalDetailsSchema),
    defaultValues: {
      dob: profile.dob,
      first_name: profile.firstName,
      last_name: profile.lastName,
      phone_number: profile.phone,
      gender: profile.gender,
      email: profile.email,
      country: profile.preferences.SELECTED_COUNTRY,
      phone_country_code: profile.phone_country_code as iPhoneNumberCodes,
    },
  });

  // Functions
  const onSubmit = async (values: z.infer<typeof UserUpdatePersonalDetailsSchema>) => {
    await updateProfile.mutateAsync({
      ...values,
      dob: new Date(values.dob),
      preferences: {
        SELECTED_COUNTRY: values.country,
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
      phone_country_code: data?.data?.phone_country_code?.trim() || "",
      preferences: {
        SELECTED_COUNTRY: data?.data.preferences.SELECTED_COUNTRY || "",
        SELECTED_CURRENCY: data?.data.preferences.SELECTED_CURRENCY || "",
        SELECTED_LANGUAGE: data?.data.preferences.SELECTED_LANGUAGE || "",
        SELECTED_PHONE_COUNTRY_CODE: data?.data.preferences.SELECTED_PHONE_COUNTRY_CODE || "",
      },
    });
    toast.success("Personal details updated", { position: "bottom-left" });

    // Refetch addresses, product, and cart
    const [addresses, cart, product, shopPolicy] = await Promise.all([
      getAddresses.mutateAsync({}),
      paymentGetCurrentCartQuery.refetch(),
      paymentGetProductQuery.mutateAsync({
        limit: 10,
        page: 1,
        country: values.country,
      }),
      getShopPolicyQuery.mutateAsync(values.country),
    ]);
    if (addresses.data[0]) {
      setAddresses(addresses.data);
    } else {
      setAddresses([]);
    }

    setShop(async (prev) => {
      const resolvedShop = await Promise.resolve(prev);

      return {
        ...resolvedShop,
        cart: cart.data?.data ?? null,
        // productList: product.data?.products.filter((product) => product.country === values.country) || [],
        productList: product.data?.products || [],
        productPagination: product.metadata,
        shopPolicy: shopPolicy.data || null,
      };
    });
  };

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const phoneCountryCode = form.getValues("phone_country_code") as keyof typeof phoneNumberMap;
    if (value.length > phoneNumberMap[phoneCountryCode] && value.length > form.getValues("phone_number").length) {
      return;
    }
    form.setValue("phone_number", value);
  };

  return (
    <div className={styles.personal}>
      <div className={clsx(styles.personal__details, styles.details)}>
        <span className={styles.details__title}>Personal Details</span>
        <form onSubmit={form.handleSubmit(onSubmit)} className={clsx(styles.details__form, styles.detailsForm)}>
          <div className={styles.detailsForm__section}>
            <Controller
              name="first_name"
              control={form.control}
              render={({ field }) => (
                <div className={clsx(styles.detailsForm__input, form.getValues("first_name") && styles.detailsForm__input__filled)}>
                  <input {...field} />
                  <label htmlFor="first_name">First Name</label>

                  {form.formState.errors.first_name && (
                    <span className={styles.detailsForm__error}>{form.formState.errors.first_name.message as string}</span>
                  )}
                </div>
              )}
            />
            <Controller
              name="last_name"
              control={form.control}
              render={({ field }) => (
                <div className={clsx(styles.detailsForm__input, form.getValues("last_name") && styles.detailsForm__input__filled)}>
                  <input {...field} />
                  <label htmlFor="last_name">Last Name</label>

                  {form.formState.errors.last_name && (
                    <span className={styles.detailsForm__error}>{form.formState.errors.last_name.message as string}</span>
                  )}
                </div>
              )}
            />
          </div>
          <div className={styles.detailsForm__section}>
            <Controller
              name="gender"
              control={form.control}
              render={({ field }) => (
                <div className={styles.detailsForm__input}>
                  <Select
                    ref={field.ref}
                    name="gender"
                    value={genderOptions.find((gender) => gender.value === field.value)}
                    options={genderOptions}
                    classNames={{
                      singleValue: () => `${styles.detailsForm__selectPlaceholder}`,
                      placeholder: () => `${styles.detailsForm__selectPlaceholder}`,
                      control: () => `${styles.detailsForm__select} ${styles.detailsForm__selectContainer}`,
                      valueContainer: () => `${styles.detailsForm__select} ${styles.detailsForm__gender}`,
                      indicatorsContainer: () => `${styles.detailsForm__select} ${styles.detailsForm__gender}`,
                    }}
                    components={{
                      IndicatorSeparator: () => null,
                    }}
                    onChange={(data) => field.onChange(data?.value)}
                    placeholder={"Gender"}
                    isClearable={false}
                    isSearchable={false}
                  />

                  {form.formState.errors.gender && (
                    <span className={styles.detailsForm__error}>{form.formState.errors.gender.message as string}</span>
                  )}
                </div>
              )}
            />
            <Controller
              name="dob"
              control={form.control}
              render={({ field }) => (
                <div className={styles.detailsForm__date}>
                  <input placeholder="DD/MM/YYYY" type="date" max="9999-12-31" {...field} />
                  <label htmlFor="dob">Date of Birth</label>

                  {form.formState.errors.dob && <span className={styles.detailsForm__error}>{form.formState.errors.dob.message as string}</span>}
                </div>
              )}
            />
          </div>
          {/* <Controller
            name="country"
            control={form.control}
            render={({ field }) => (
              <div className={styles.detailsForm__input}>
                <Select
                  ref={field.ref}
                  name="country"
                  value={countries.find((countries) => countries.value === field.value)}
                  options={countries}
                  classNames={{
                    singleValue: () => `${styles.detailsForm__selectPlaceholder}`,
                    placeholder: () => `${styles.detailsForm__selectPlaceholder}`,
                    control: () => `${styles.detailsForm__select} ${styles.detailsForm__selectContainer}`,
                    valueContainer: () => `${styles.detailsForm__select} ${styles.detailsForm__gender}`,
                    indicatorsContainer: () => `${styles.detailsForm__select} ${styles.detailsForm__gender}`,
                  }}
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  onChange={(data) => field.onChange(data?.value)}
                  placeholder={"Country"}
                  isClearable={false}
                  isSearchable={false}
                />
              </div>
            )}
          /> */}
          <div className={clsx(styles.personal__contact, styles.contact)}>
            <span className={styles.contact__title}>Contact Details</span>
            <span className={styles.contact__description}>We'll use this information to send you essential updates about your appointments.</span>
            <Controller
              name="email"
              control={form.control}
              render={({ field }) => (
                <div
                  className={clsx(styles.detailsForm__input, styles.detailsForm__email, form.getValues("email") && styles.detailsForm__input__filled)}
                >
                  <input {...field} />
                  <label htmlFor="email">Email</label>

                  {form.formState.errors.email && <span className={styles.detailsForm__error}>{form.formState.errors.email.message as string}</span>}
                </div>
              )}
            />
            <div className={styles.detailsForm__section}>
              <Controller
                name="phone_country_code"
                control={form.control}
                render={({ field }) => (
                  <div className={clsx(styles.detailsForm__input, styles.detailsForm__countryCode)}>
                    <Select
                      ref={field.ref}
                      name="phone_country_code"
                      value={countryCodes.find((countryCode) => countryCode.value === field.value)}
                      options={countryCodes}
                      classNames={{
                        singleValue: () => `${styles.detailsForm__selectPlaceholder}`,
                        placeholder: () => `${styles.detailsForm__selectPlaceholder}`,
                        control: () => `${styles.detailsForm__select} ${styles.detailsForm__selectContainer}`,
                        valueContainer: () => `${styles.detailsForm__select} ${styles.detailsForm__gender}`,
                        indicatorsContainer: () => `${styles.detailsForm__select} ${styles.detailsForm__gender}`,
                      }}
                      components={{
                        IndicatorSeparator: () => null,
                      }}
                      onChange={(data) => field.onChange(data?.value)}
                      placeholder={"Country Code"}
                      isClearable={false}
                      isSearchable={true}
                    />

                    {form.formState.errors.phone_country_code && (
                      <span className={styles.detailsForm__error}>{form.formState.errors.phone_country_code.message as string}</span>
                    )}
                  </div>
                )}
              />
              <Controller
                name="phone_number"
                control={form.control}
                render={({ field }) => (
                  <div className={clsx(styles.detailsForm__input, form.getValues("phone_number") && styles.detailsForm__input__filled)}>
                    <input {...field} type="number" onChange={handlePhoneNumberChange} />
                    <label htmlFor="phone_number">Phone Number</label>
                    {form.formState.errors.phone_number && (
                      <span className={styles.detailsForm__error}>{form.formState.errors.phone_number.message as string}</span>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
          <button typeof="submit" className={styles.detailsForm__button} type="submit">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
