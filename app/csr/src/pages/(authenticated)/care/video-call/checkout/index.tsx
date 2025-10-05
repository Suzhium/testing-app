import {
  type IShopAtom,
  type PaymentMethod,
  countryAtom,
  countryCodeAtom,
  currencyAtom,
  shopAtom,
  subscriptionAtom,
  tokenAtom,
  userAtom,
} from "@/atoms";
import { DEFAULT_APPOINTMENT_FORM, appointmentFormAtom } from "@/atoms/appointment";
import { Async } from "@/components/async";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import countries from "@/lib/all-countries";
import { stringToBase64 } from "@/lib/crypto";
import type { Country } from "@/models";
import type { IAppointmentDetailResponse } from "@/models/appointment";
import {
  useCheckAppointmentPrice,
  usePaymentCreateAppointmentPaymentIntentMutation,
  usePaymentGetPaymentMethodsQuery,
  usePaymentValidateAppointmentCouponMutation,
} from "@/query";
import { useGetAppointmentDetail } from "@/query/appointment/get-appointment-detail";
import { useProcessPayment } from "@/query/appointment/process-payment";
import { env } from "@env";
import { useAtom } from "jotai";
import moment from "moment";
import { Suspense, lazy, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const CheckoutDesktop = lazy(() => import("@/components/care/desktop/checkout/CheckoutDesktop"));
const CheckoutMobile = lazy(() => import("@/components/care/mobile/checkout/CheckoutMobile"));

type ChekoutStep = "INFORMATION" | "PAYMENT";

export function Component() {
  // State
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [token] = useAtom(tokenAtom);
  const [user] = useAtom(userAtom);
  const [shop, setShop] = useAtom(shopAtom);
  const [step, setStep] = useState<ChekoutStep>("INFORMATION");
  const [, setCountries] = useAtom(countryAtom);
  const [, setCurrencies] = useAtom(currencyAtom);
  const [subscription] = useAtom(subscriptionAtom);
  const [countryCodes, setCountryCodes] = useAtom(countryCodeAtom);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Query
  const processPayment = useProcessPayment();
  const getAppointmentDetail = useGetAppointmentDetail();
  const getPaymentMethodsQuery = usePaymentGetPaymentMethodsQuery({ enabled: false });
  const createAppointmentPaymentIntent = usePaymentCreateAppointmentPaymentIntentMutation();
  const validateAppointmentCoupon = usePaymentValidateAppointmentCouponMutation();
  const checkAppointmentPrice = useCheckAppointmentPrice();

  // Functions
  const fetchCountries = async () => {
    setCountries(
      countries.map((country: Country) => ({
        value: country.code,
        label: country.name,
      })),
    );

    setCurrencies(
      countries.map((country: Country) => ({
        value: country.currency.code,
        label: country.currency.name,
      })),
    );

    setCountryCodes(
      countries.map((country: Country) => ({
        label: `${country.name} (+${country.phone_code})`,
        value: country.phone_code,
      })),
    );
  };

  const handleChangeStep = (newStep: "INFORMATION" | "PAYMENT") => {
    if (newStep === "PAYMENT") {
      handleBookAppointment();
    }
    setStep(newStep);
  };

  const validateCoupon = async () => {
    try {
      const res = await validateAppointmentCoupon.mutateAsync({ coupon_id: appointmentForm.discount_code });

      let final_price = appointmentForm.price;
      let discount = 0;
      if (res.data.type === "percent_off") {
        discount = (final_price * res.data.percent_off) / 100;
        final_price = final_price - discount;
      }

      if (res.data.type === "fixed_amount_off") {
        discount = res.data.amount_off;
        final_price = final_price - discount;
      }

      setAppointmentForm({
        ...appointmentForm,
        discount_valid: true,
        discount_type: "coupon",
        discount,
        final_price,
      });
    } catch {
      toast.error("Invalid coupon code");
    }
  };

  const handleBookAppointment = async () => {
    try {
      // Remove unnecessary properties from appointmentForm
      const {
        isInitialized,
        client_secret,
        current_location,
        dob,
        gender,
        isPopoverOpen,
        past_locations,
        payment_method_id,
        phone_number,
        relationship_status,
        treatment_date_plan,
        typed_location,
        ...finalizedAppointment
      } = appointmentForm;

      const encodedPayload = Buffer.from(JSON.stringify(finalizedAppointment)).toString("base64").replaceAll("/", "SINGLESLASH");
      const encodedReturnUrl = `/care/video-call/checkout/confirmation/${encodedPayload}`;

      let retryCount = 0;
      let readyToProceed = false;
      let appointmentDetail: IAppointmentDetailResponse | undefined;
      while (retryCount < 3 && !readyToProceed) {
        const appointment = await getAppointmentDetail.mutateAsync({
          appointment_id: appointmentForm.appointment_id,
        });

        if (["READY_TO_PROCESS", "WAITING_FOR_PAYMENT"].includes(appointment.data.status)) {
          readyToProceed = true;
          appointmentDetail = appointment;
        } else {
          retryCount++;
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
      }

      if (!readyToProceed) {
        toast.error("Appointment isn't ready to proceed. Please try again...");

        return;
      }

      if (
        appointmentDetail?.data?.status &&
        ["READY_TO_PROCESS"].includes(appointmentDetail.data.status) &&
        appointmentDetail.data.doctor_name === ""
      ) {
        try {
          await processPayment.mutateAsync({
            ...appointmentForm,
            email: token.role === "guest" ? appointmentForm.email : user.email,
            name: token.role === "guest" ? appointmentForm.name : user.firstName,
            phone_number: `+${appointmentForm.country_code}${appointmentForm.phone_number}`,
            dob: /^\d{4}-\d{2}-\d{2}$/.test(appointmentForm.dob)
              ? appointmentForm.dob
              : moment(appointmentForm.dob, "DD/MM/YYYY").format("YYYY-MM-DD"),
            relationship_status: appointmentForm.relationship_status,
            focus_area: (appointmentForm.focus_area_other ?? appointmentForm.focus_area).replaceAll("Others", "").trim(),
            current_location: (appointmentForm.current_location_other ?? appointmentForm.current_location).replaceAll("Others", "").trim(),
            past_locations: [...appointmentForm.past_locations.split(","), appointmentForm.typed_location].filter((loc) => Boolean(loc)).join(","),
            treatment_date_plan: appointmentForm.treatment_date_plan,
          });
        } catch {
          toast.error("Appointment reservation is expired. Please choose another appointment slot...");

          const checkAppointmentPriceResult = await checkAppointmentPrice.mutateAsync();

          let discount = 0;
          let discount_code = "";
          let discount_type = "";
          let final_price = shop.shopPolicy?.appointment_price_cents || 0;
          if (checkAppointmentPriceResult.data?.amount_cents === 0) {
            discount = shop.shopPolicy?.appointment_price_cents || 0;
            discount_code = checkAppointmentPriceResult.data?.benefit_name;
            discount_type = "membership";
            final_price = 0;
          }

          setAppointmentForm({
            ...DEFAULT_APPOINTMENT_FORM,
            discount,
            discount_code,
            discount_type,
            final_price,
            price: shop.shopPolicy?.appointment_price_cents || 0,
            email: token.role === "user" ? user.email : null,
            name: token.role === "user" ? `${user.firstName} ${user.lastName}` : null,
            gender: token.role === "user" ? user.gender : "",
            dob: token.role === "user" ? user.dob : "",
            isInitialized: true,
          });

          return navigate("/care/video-call/schedule");
        }
      }

      toast.info("Setting up payment...");

      const paymentMethods = await getPaymentMethodsQuery.refetch();

      let paymentMethodId: string | null = null;
      if ((paymentMethods?.data?.data.payment_methods ?? []).length > 0 && paymentMethods?.data?.data.payment_methods[0]) {
        const pm = paymentMethods.data.data.payment_methods[0];
        setSelectedPaymentMethod({
          id: pm.id,
          brand: pm.brand,
          lastDigits: pm.last_digits,
          expMonth: pm.exp_month,
          expYear: pm.exp_year,
          country: pm.country,
          issuer: pm.issuer,
          funding: pm.funding,
        });

        paymentMethodId = pm.id;
      }

      const paymentIntent = await createAppointmentPaymentIntent.mutateAsync({
        currency: shop.shopPolicy?.currency ?? "sgd",
        appointment_id: appointmentForm.appointment_id,
        payment_method_id: paymentMethodId,
        coupon_id: appointmentForm.discount_code,
        return_url: `${env.VITE_SSR_URL}${encodedReturnUrl}`,
        email: (token.role === "guest" ? appointmentForm.email : user.email) ?? "",
      });

      setAppointmentForm({
        ...appointmentForm,
        client_secret: paymentIntent.data.client_secret,
        order_id: paymentIntent.data.order_id,
      });

      setStep("PAYMENT");
    } catch (e) {
      console.error(e);
      toast.error("Error booking appointment. Please try again...");
    }
  };

  const setSelectedPaymentMethod = (value: PaymentMethod | null) => {
    setShop(async (prev) => {
      const resolvedShop: IShopAtom = await Promise.resolve(prev);

      return {
        ...resolvedShop,
        stripe: {
          ...resolvedShop.stripe,
          selectedPaymentMethod: value,
        },
      };
    });
  };

  const handleBack = () => {
    const appointmentFormCache = stringToBase64(JSON.stringify(appointmentForm));

    window.location.replace(`/care/video-call/schedule?_aptfm=${appointmentFormCache}`);
  };

  const init = async () => {
    fetchCountries();

    if (!appointmentForm.isInitialized) {
      navigate("/care/video-call/schedule", { replace: true });
      return;
    }
  };

  useEffect(() => {
    let newErrors = { ...errors };

    // check email validity
    const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(appointmentForm.email ?? "");
    if (!isValidEmail) {
      newErrors = { ...newErrors, email: "Invalid email format" };
    } else {
      newErrors = { ...newErrors, email: null };
    }

    setErrors(newErrors);
  }, [appointmentForm]);

  useEffect(() => {
    // prevent browser back button from navigating to previous page
    window.onpopstate = (event) => {
      console.error("Back button disabled");

      event.preventDefault();

      if (step === "INFORMATION") handleBack();
      else setStep("INFORMATION");
    };
  }, []);

  return (
    <Async request={init}>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <CheckoutMobile
            handleChangeStep={handleChangeStep}
            handleBookAppointment={handleBookAppointment}
            validateCoupon={validateCoupon}
            shop={shop}
            token={token}
            appointmentForm={appointmentForm}
            setAppointmentForm={setAppointmentForm}
            step={step}
            setStep={setStep}
            subscription={subscription}
            navigate={navigate}
            countryCodes={countryCodes}
            errors={errors}
            handleBack={handleBack}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <CheckoutDesktop
            handleChangeStep={handleChangeStep}
            handleBookAppointment={handleBookAppointment}
            validateCoupon={validateCoupon}
            shop={shop}
            token={token}
            appointmentForm={appointmentForm}
            setAppointmentForm={setAppointmentForm}
            step={step}
            setStep={setStep}
            subscription={subscription}
            navigate={navigate}
            countryCodes={countryCodes}
            errors={errors}
            handleBack={handleBack}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
