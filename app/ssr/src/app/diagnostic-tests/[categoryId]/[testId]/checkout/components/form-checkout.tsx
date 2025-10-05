"use client";

import { useApiMutateValidateCouponTest } from "@/api/payment/test-coupon";
import { useApiGetUserProfile } from "@/api/user/profile";
import ComboboxCountryCode from "@/app/diagnostic-tests/[categoryId]/[testId]/checkout/components/combobox-country-code";
import { userAtom } from "@/atoms";
import { TTestCheckoutAtom, bloodTestsCheckoutAtom } from "@/atoms/diagnostic-tests";
import { Icon } from "@/components/icon";
import ShowIf from "@/components/show-if";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import allCountries from "@/constants/all-countries";
import { useBloodTest } from "@/hooks/use-blood-test";
import { formatMoneyCurrency } from "@/lib/number";
import { isValidEmail } from "@/lib/string";
import { TTestCheckout } from "@/types/diagnostic-tests";
import { useAtom } from "jotai";
import { type FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type FormCheckoutProps = {
  isLoading?: boolean;
  onSubmit: (val: TTestCheckout) => void;
};

type FormValues = {
  name: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
};

const FormCheckout: FC<FormCheckoutProps> = ({ isLoading: isParentLoading, onSubmit }) => {
  const [code, setCode] = useState<string>("");
  const [codeSubmitted, setCodeSubmitted] = useState<string>("");
  const [user] = useAtom(userAtom);
  const [bloodTestsCheckout, setBloodTestsCheckout] = useAtom(bloodTestsCheckoutAtom);
  const { data: userData, isFetched: isUserFetched, isError: isUserError } = useApiGetUserProfile({});
  const { mutateAsync: mutateCoupon, isPending: isMutatingCoupon } = useApiMutateValidateCouponTest({});

  const isLoading = isParentLoading || isMutatingCoupon;

  const countryCodes = allCountries.map((country) => {
    const code = country.phone_code.replace(/^\+/, "").replace(/\s+/g, "-");
    return {
      value: code,
      label: `${country.name} (+${code})`,
    };
  });

  const { test, testPrice, testPricePolicy } = useBloodTest();
  if (!user || !test || !testPrice) return null;

  const basePrice = testPrice?.price || 0;

  const form = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      countryCode: "",
      phoneNumber: "",
    },
  });

  const {
    handleSubmit,
    formState: { isValid },
    control,
  } = form;

  const onApplyCode = async () => {
    setCodeSubmitted("");
    await setCouponCode(undefined);

    if (code) {
      try {
        const res = await mutateCoupon({ coupon_id: code });
        setCodeSubmitted(code);

        if (res.data?.is_valid) {
          await setCouponCode(code);
          setCode("");
          await setDiscount(res.data.type === "percent_off" ? (basePrice * (res.data.percent_off || 0)) / 100 : res.data.amount_off || 0);
        }
      } catch (_error) {
        setCodeSubmitted(code);
      }
    }
  };

  const setDiscount = async (discount: number) => {
    await setBloodTestsCheckout(async (prev): Promise<TTestCheckoutAtom> => {
      const resolvedData = await Promise.resolve(prev);
      const total = Math.max(0, basePrice - discount);
      return {
        ...resolvedData,
        discount,
        total,
        stripe: { ...resolvedData.stripe, currency: testPrice?.currency },
      };
    });
  };

  const setCouponCode = async (code?: string) => {
    await setBloodTestsCheckout(async (prev): Promise<TTestCheckoutAtom> => {
      const resolvedData = await Promise.resolve(prev);
      return { ...resolvedData, couponCode: code ? code : undefined };
    });
  };

  // Custom submit handler
  const handleFormSubmit = (data: FormValues) => {
    if (!isValid) {
      // Optionally, trigger validation feedback
      form.trigger();
      return;
    }

    onSubmit({
      ...data,
      couponCode: codeSubmitted,
      discount: bloodTestsCheckout.discount,
      total: bloodTestsCheckout.total,
    });
  };

  useEffect(() => {
    if (userData?.data && isUserFetched && !isUserError) {
      const userName = `${userData.data.first_name || ""} ${userData.data.last_name || ""}`.trim();
      const userPhone = (userData.data.phone || "").trim();
      const userEmail = (userData.data.email || "").trim();
      const countryCode = (userData.data.phone_country_code || userData.data.preferences.SELECTED_PHONE_COUNTRY_CODE || "").trim();

      form.reset({
        name: userName,
        email: userEmail,
        countryCode: countryCode || "65", // Default to Singapore if not set
        phoneNumber: userPhone.replace(/\D/g, ""), // Remove non-numeric characters
      });
    }
  }, [userData, isUserFetched, isUserError]);

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="col-span-1 desktop:space-y-10">
        <div className="px-4 py-8 space-y-5 bg-neutral-n0 desktop:pl-0 desktop:py-0">
          <Text variant="h6">Personal Details</Text>

          <div>
            <div className="grid grid-cols-1 gap-5">
              <div className="col-span-1">
                <FormField
                  control={control}
                  name="name"
                  rules={{ required: "Name is required" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Name*" className="w-full p-4 text-base h-14" disabled={isLoading} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="col-span-1">
                <FormField
                  control={control}
                  name="email"
                  rules={{
                    required: "Email address is required",
                    validate: (value) => isValidEmail(value) || "Invalid email address",
                  }}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Email*" className="w-full p-4 text-base h-14" disabled={isLoading} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="col-span-1">
                    <FormField
                      control={control}
                      name="countryCode"
                      rules={{ required: "Country code is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <ComboboxCountryCode
                              isLoading={isLoading}
                              options={countryCodes}
                              value={countryCodes.find((c) => c.value.trim() === field.value.trim()) ?? null}
                              onChange={(option) => field.onChange(option?.value ?? "")}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="col-span-1">
                    <FormField
                      control={control}
                      name="phoneNumber"
                      rules={{
                        required: "Phone number is required",
                        validate: (value) => {
                          const countryCode = form.getValues("countryCode");

                          if (!/^\d+$/.test(value)) {
                            return "Phone number must contain only numbers";
                          }

                          if (countryCode === "65") {
                            // Singapore phone number validation, which must start with 6, 8, or 9 and be 8 digits long
                            if (!/^[689]\d{7}$/.test(value)) {
                              return "Enter a valid Singapore phone number";
                            }
                          }

                          return true;
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              placeholder="Phone Number*"
                              className="w-full p-4 text-base h-14"
                              disabled={isLoading}
                              {...field}
                              inputMode="numeric"
                              pattern="[0-9]*"
                              onChange={(e) => {
                                // Only allow numbers
                                const value = e.target.value.replace(/\D/g, "");
                                field.onChange(value);
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Text variant="caption">We'll contact this number if we need to contact you about your test.</Text>
              </div>
            </div>
          </div>
        </div>

        <div className="h-3 bg-neutral-n300 desktop:hidden">&nbsp;</div>

        <div className="px-4 py-8 space-y-5 bg-neutral-n0 desktop:pl-0 desktop:py-0">
          <Text variant="h6">Have a promo code?</Text>

          <div className="flex flex-row items-center gap-3 mt-5">
            <Input
              className="h-12"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => {
                if (e.key === "Enter") onApplyCode();
              }}
              disabled={isLoading}
            />
            <Button type="button" variant="secondary" onClick={onApplyCode} disabled={isLoading}>
              Apply Code
            </Button>
          </div>
        </div>

        <div className="h-3 bg-neutral-n300 desktop:hidden">&nbsp;</div>

        <div className="px-4 py-8 space-y-8 bg-neutral-n0 desktop:pl-0 desktop:py-0">
          <div className="space-y-5">
            <Text variant="h6">Price Details</Text>

            <div className="flex flex-row items-center justify-between">
              <Text variant="body">Test Price</Text>
              <Text variant="body">{formatMoneyCurrency(testPrice.price, testPrice.currency, testPricePolicy)}</Text>
            </div>

            <ShowIf condition={!!codeSubmitted && bloodTestsCheckout.discount > 0}>
              <div className="flex flex-row items-center justify-between">
                <div className="flex flex-row items-center gap-1">
                  <Text variant="body" className="font-semibold text-pretty text-primary-p500">
                    {codeSubmitted}
                  </Text>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-auto p-1"
                    disabled={isLoading}
                    onClick={async () => {
                      setCode("");
                      setCodeSubmitted("");
                      await setCouponCode(undefined);
                      await setDiscount(0);
                    }}
                    aria-label="Remove promo code"
                    title="Remove promo code"
                  >
                    <Icon size="sm">close</Icon>
                  </Button>
                </div>
                <Text variant="body" className="font-semibold text-pretty text-primary-p500">
                  -{formatMoneyCurrency(bloodTestsCheckout.discount, testPrice.currency, testPricePolicy)}
                </Text>
              </div>
            </ShowIf>

            <Separator />

            <div className="flex flex-row items-center justify-between">
              <Text variant="subheading">Total</Text>
              <Text variant="subheading">
                {formatMoneyCurrency(testPrice.price - (bloodTestsCheckout.discount || 0), testPrice.currency, testPricePolicy)}
              </Text>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            Proceed to Payment
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default FormCheckout;
