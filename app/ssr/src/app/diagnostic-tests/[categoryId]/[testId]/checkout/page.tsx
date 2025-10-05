"use client";

import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useAtom } from "jotai";
import { redirect, useParams, useRouter, useSearchParams } from "next/navigation";
import { type FC, Fragment, useEffect, useState } from "react";
import { toast } from "sonner";

import { TApiTestPaymentIntentPayload, useApiGetTemporaryOrder, useApiMutateTestPaymentIntent } from "@/api/payment/test-payment";
import FormCheckout from "@/app/diagnostic-tests/[categoryId]/[testId]/checkout/components/form-checkout";
import { DEFAULT_BLOOD_TEST_ATOM, DEFAULT_BLOOD_TEST_CURRENCY, TTestCheckoutAtom, bloodTestsCheckoutAtom } from "@/atoms/diagnostic-tests";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { BloodTestProvider, useBloodTest } from "@/hooks/use-blood-test";
import { formatDate } from "@/lib/date";
import { formatMoneyCurrency } from "@/lib/number";
import { TTest, TTestCategory, TTestCheckout, TTestPayment, TTestPrice } from "@/types/diagnostic-tests";

type BloodTestCheckoutPageProps = {};

const BlockCheckout = ({ onSubmit, isLoading }: { onSubmit: (val: TTestCheckout) => void; isLoading: boolean }) => {
  const router = useRouter();

  const { categoryId, testId, test, testPrice, testPricePolicy } = useBloodTest();
  if (!test || !testPrice) return null;

  return (
    <Fragment>
      <Container className="p-0 desktop:px-19 desktop:py-11">
        <div className="grid grid-cols-1 gap-0 desktop:grid-cols-2 desktop:gap-20">
          {/* Left */}
          <section className="col-span-1 px-4 py-8 space-y-5 bg-neutral-n0 desktop:pl-0 desktop:py-0">
            <div className="flex flex-row items-center gap-4">
              <Button
                className="hidden desktop:flex"
                variant="icon"
                size="icon_default"
                onClick={() => {
                  if (window.history.length > 1) {
                    router.back(); // Navigate back to the previous page
                  } else {
                    router.push(`/diagnostic-tests/${categoryId}/${testId}`); // Redirect to the fallback route (e.g., accounts) if no history is available
                  }
                }}
              >
                <Icon size="xl">arrow_left_alt</Icon>
              </Button>

              <Text variant="h6">Test Details</Text>
            </div>

            <div className="flex flex-row items-center gap-3 p-4 rounded-lg bg-neutral-n100">
              <div className="flex-none">
                <img src={test.imagePath} alt={test.name} className="w-16 h-16 rounded-lg" />
              </div>

              <div className="flex flex-col items-start justify-between flex-1 gap-0 desktop:flex-row desktop:items-center desktop:gap-3">
                <div className="flex-1">
                  <Text variant="body" className="font-semibold line-clamp-2">
                    {test.name}
                  </Text>
                </div>

                <div className="flex-none">
                  <Text variant="body" className="font-semibold">
                    {formatMoneyCurrency(testPrice.price, testPrice.currency, testPricePolicy)}
                  </Text>
                </div>
              </div>
            </div>
          </section>

          <div className="h-3 bg-neutral-n300 desktop:hidden">&nbsp;</div>

          {/* Right */}
          <FormCheckout onSubmit={onSubmit} isLoading={isLoading} />
        </div>
      </Container>
    </Fragment>
  );
};

const BlockCheckoutPayment = ({ onClickBack, bloodTestsCheckout }: { onClickBack: () => void; bloodTestsCheckout: TTestCheckoutAtom }) => {
  const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

  return (
    <div className="w-full mx-auto space-y-8 max-w-7xl desktop:px-19 desktop:py-12">
      <Button className="hidden desktop:flex" variant="icon" size="icon_default" onClick={onClickBack}>
        <Icon size="xl">arrow_left_alt</Icon>
      </Button>

      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret: bloodTestsCheckout.stripe.clientSecret || "" }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
};

const BlockCheckoutSuccess = ({ payment }: { detail: TTestCheckout | null; payment: TTestPayment | null }) => {
  const { test, categoryId, testId, testPrice, testPricePolicy } = useBloodTest();
  if (!test || !testPrice) return null;

  return (
    <Fragment>
      <Container className="p-0 desktop:px-19 desktop:py-11">
        <div className="space-y-7">
          <div className="flex flex-row items-start gap-5 px-4 desktop:px-0">
            <div className="flex flex-col items-center flex-1 gap-5">
              <Text variant="h4" className="mt-10 text-center ">
                You're all set!
              </Text>
              <Text variant="body" className="text-center">
                Thanks for booking your fertility test. We've sent you a confirmation email at <span className="font-semibold">{payment?.email}</span>{" "}
                with your purchase details. You'll also receive an email or SMS with a link to book your test appointment at a preferred time and
                location that works for you.
              </Text>
            </div>
            <div className="hidden desktop:flex">
              <Button
                variant="ghost"
                size="icon_default"
                onClick={() => {
                  window.location.replace(`/diagnostic-tests/${categoryId}/${testId}`); // Redirect to the test details page
                }}
              >
                <Icon size="xl">close</Icon>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 px-4 desktop:gap-6 desktop:grid-cols-12 desktop:px-0">
            <div className="flex flex-col items-stretch col-span-7 gap-6">
              {/*  */}
              <div className="space-y-8 rounded-lg bg-neutral-n200 p-7">
                <div className="space-y-3">
                  <Text variant="h5">Your Test Order Is Confirmed</Text>
                  <div className="space-y-1">
                    <Text variant="subtitle2" className="text-neutral-n700">
                      Purchase ID: {payment?.purchaseId}
                    </Text>
                    {payment?.purchaseDate && (
                      <Text variant="subtitle2" className="text-neutral-n700">
                        Purchase Date: {formatDate(payment?.purchaseDate, "dd MMM yyyy")}
                      </Text>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Text className="font-semibold text-neutral-n700">What Happens Next</Text>
                  <Text>
                    📅 Schedule Your Test – Look out for an email or SMS with a link to book your appointment at a preferred time and location.
                  </Text>
                </div>
              </div>

              {/*  */}
              <div className="space-y-8 rounded-lg bg-neutral-n200 p-7">
                <div className="space-y-8">
                  <Text variant="h5">Payment Details</Text>

                  <div className="space-y-6">
                    <div className="space-y-1">
                      <Text variant="body" className="font-semibold text-neutral-n700">
                        Payment Method
                      </Text>
                      <Text variant="body" className="text-neutral-n700">
                        Credit Card ({payment?.paymentMethod?.last_digits})
                      </Text>
                    </div>

                    {payment?.paymentDate && (
                      <div className="space-y-1">
                        <Text variant="body" className="font-semibold text-neutral-n700">
                          Payment Date
                        </Text>
                        <Text variant="body" className="text-neutral-n700">
                          {formatDate(payment?.paymentDate, "dd MMM yyyy HH:mm:ss")}
                        </Text>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="space-y-5">
                    <Text variant="subheading">Price Details</Text>

                    <div className="flex flex-row items-center justify-between gap-3">
                      <Text variant="body" className="flex-1 text-neutral-n700">
                        {test.name}
                      </Text>
                      <Text variant="body" className="flex-none text-neutral-n700">
                        {formatMoneyCurrency(testPrice.price, testPrice.currency, testPricePolicy)}
                      </Text>
                    </div>

                    {payment?.discounts && payment?.discounts.length > 0 && (
                      <div className="flex items-start justify-between gap-3 mt-5">
                        <Text variant="body" className="font-semibold text-pretty text-primary-p500">
                          {payment?.discounts[0]?.name}
                        </Text>

                        <Text variant="body" className="font-semibold text-primary-p500">
                          -{formatMoneyCurrency(payment?.discounts[0]?.amount_cents ?? 0, testPrice.currency, testPricePolicy)}
                        </Text>
                      </div>
                    )}

                    <Separator />

                    <div className="flex flex-row items-center justify-between gap-3">
                      <Text variant="subheading2" className="flex-1">
                        Total
                      </Text>
                      <Text variant="subheading2" className="flex-none">
                        {formatMoneyCurrency(payment?.totalAmountCents ?? 0, testPrice.currency, testPricePolicy)}
                      </Text>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/*  */}
            <div className="items-stretch w-full col-span-7 mb-10 space-y-8 rounded-lg desktop:col-span-5 bg-neutral-n200 p-7">
              <div className="space-y-5">
                <Text variant="h5">Test Purchase Policies</Text>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Text variant="subtitle2" className="font-semibold text-neutral-n700">
                      Test Validity
                    </Text>
                    <Text variant="body">
                      Appointments for health services purchased online must be scheduled and fulfilled within three (3) months from the date of
                      purchase. Failure to do so may result in the forfeiture of the service, with no eligibility for a refund.
                    </Text>
                  </div>

                  <div className="space-y-2">
                    <Text variant="subtitle2" className="font-semibold text-neutral-n700">
                      Cancellation and Refund Policy
                    </Text>
                    <Text variant="body">Zora Health does not accept cancellations or refunds except under the following circumstances:</Text>

                    <ul className="pl-5 list-disc">
                      <Text as="li">The patient is medically unable to complete the service.</Text>
                      <Text as="li">System errors result in duplicate orders or order errors.</Text>
                      <Text as="li">Zora Health is unable to provide the purchased service.</Text>
                      <Text as="li">
                        Cancellation requests must be made within 7 days of purchase and at least 3 days before the scheduled appointment.
                      </Text>
                      <Text as="li">Once the service has commenced, cancellations or refunds will not be allowed except in special cases.</Text>
                      <Text as="li">Cancellations due to a change of mind are not permitted.</Text>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <Text variant="subtitle2" className="font-semibold text-neutral-n700">
                      Disclaimers
                    </Text>

                    <ul className="pl-5 list-disc">
                      <Text as="li">
                        These clinical tests, treatments or services are conducted by Zora Health's partner clinics. Clients acknowledge that Zora
                        Health operates as a separate entity from its partner clinics and healthcare providers.
                      </Text>
                      <Text as="li">
                        Zora Health does not provide medical advice or diagnoses, including any communications through its Care Advocates or other
                        representatives.
                      </Text>
                      <Text as="li">
                        Any medical advice or diagnosis given by partner clinics is the sole responsibility of those clinics and does not constitute
                        advice or diagnosis from Zora Health.
                      </Text>
                      <Text as="li">Zora Health is not liable for any medical advice, diagnoses, or treatments provided by its partner clinics.</Text>
                      <Text as="li">
                        Registration fees, medication orders, and additional investigations may incur additional charges according to the clinic's
                        prevailing rates.
                      </Text>
                      <Text as="li">
                        Appointment timings may vary or be rescheduled at the discretion of the partner clinic due to emergencies such as last-minute
                        deliveries or surgeries. We apologise for any inconvenience caused in such instances.
                      </Text>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Fragment>
  );
};

const BloodTestCheckoutPage: FC<BloodTestCheckoutPageProps> = () => {
  const searchParams = useSearchParams();
  const initialPage = searchParams.get("page");
  const initialOrderId = searchParams.get("order_id");

  const { categoryId: paramsCategoryID, testId: paramsTestId } = useParams<{ categoryId: TTestCategory; testId: string }>();

  const [page, setPage] = useState<"checkout" | "payment" | "success">((initialPage as null) ?? "checkout");
  const [checkoutDetail, setCheckoutDetail] = useState<TTestCheckout | null>(null);
  const [paymentDetail, setPaymentDetail] = useState<TTestPayment | null>(null);
  const { mutateAsync: mutateTestPaymentIntent, isPending: isMutatingPayment } = useApiMutateTestPaymentIntent({});
  const [bloodTestsCheckout, setBloodTestsCheckout] = useAtom(bloodTestsCheckoutAtom);
  const {
    data: temporaryOrder,
    isError: isTemporaryOrderError,
    isFetched: isTemporaryOrderFetched,
    error: temporaryOrderError,
  } = useApiGetTemporaryOrder({ id: initialOrderId ?? "" });

  const { test, testPrice, setCategoryById, setTestId, testId, categoryId } = useBloodTest();

  // Reset course subscription atom to default values
  // This is to ensure that the atom is reset when the component mounts
  // and to avoid any stale data from previous subscriptions
  const resetTestCheckout = async ({ test, testPrice }: { test: TTest | null; testPrice: TTestPrice | null }) => {
    if (!test) {
      await setBloodTestsCheckout(() => {
        return DEFAULT_BLOOD_TEST_ATOM;
      });
      return;
    }

    await setBloodTestsCheckout(async (prev): Promise<TTestCheckoutAtom> => {
      const resolvedData = await Promise.resolve(prev);
      const basePrice = testPrice?.price || 0;
      const total = Math.max(0, basePrice - resolvedData.discount);

      return {
        ...resolvedData,
        total,
        price: testPrice,
        test: { id: test.id },
        stripe: { ...resolvedData.stripe, currency: testPrice?.currency || DEFAULT_BLOOD_TEST_CURRENCY },
      };
    });
  };

  const setCheckoutData = async (clientSecret: string | null, orderId: string) => {
    await setBloodTestsCheckout(async (prev): Promise<TTestCheckoutAtom> => {
      const resolvedData = await Promise.resolve(prev);
      return { ...resolvedData, orderId, stripe: { ...resolvedData.stripe, clientSecret } };
    });
  };

  const onSubmit = async (paymentData: TApiTestPaymentIntentPayload) => {
    if (!testPrice) {
      toast.error("Unable to process your payment. Please try to reload the page and try again.");
      return;
    }

    await mutateTestPaymentIntent(paymentData, {
      onSuccess: (data) => {
        setCheckoutData(data.data.client_secret, data.data.order_id);
        setPage("payment");
      },
      onError: (_error) => {
        toast.error("Failed to create test intent");
      },
    });
  };

  useEffect(() => {
    resetTestCheckout({ test, testPrice });
  }, [test]);

  useEffect(() => {
    if (testPrice) {
      setBloodTestsCheckout((prev) => ({
        ...prev,
        total: testPrice.price,
      }));
    }
  }, [testPrice]);

  useEffect(() => {
    // Handle success case
    if (initialPage === "success" && temporaryOrder?.data && isTemporaryOrderFetched && !isTemporaryOrderError) {
      setPage("success");
      setPaymentDetail({
        purchaseId: temporaryOrder.data.id,
        purchaseDate: new Date().toISOString(),
        paymentDate: new Date().toISOString(),
        paymentMethod: {
          id: temporaryOrder.data.id,
          last_digits: temporaryOrder.data.last_4_digits,
        },
        discounts: temporaryOrder.data.discounts,
        totalAmountCents: temporaryOrder.data.amount_cents,
        originalAmountCents: temporaryOrder.data.original_amount_cents,
        currency: temporaryOrder.data.currency,
        // biome-ignore lint:
        email: (temporaryOrder.data.custom_detail as any)?.email,
      });
      return;
    }

    // Handle error case - redirect if there's an error or if order is not found
    if (isTemporaryOrderFetched && isTemporaryOrderError) {
      return redirect(`/diagnostic-tests/${categoryId}/${testId}`);
    }
  }, [initialPage, temporaryOrder, isTemporaryOrderError, isTemporaryOrderFetched, temporaryOrderError]);

  useEffect(() => {
    setCategoryById(paramsCategoryID);
    setTestId(paramsTestId, paramsCategoryID);
  }, []);

  if (!test || !testPrice || !testId) {
    return null;
  }

  if (page === "payment") return <BlockCheckoutPayment onClickBack={() => setPage("checkout")} bloodTestsCheckout={bloodTestsCheckout} />;
  if (page === "success") return <BlockCheckoutSuccess detail={checkoutDetail} payment={paymentDetail} />;

  return (
    <BlockCheckout
      isLoading={isMutatingPayment}
      onSubmit={async (val) => {
        setCheckoutDetail(val);

        await onSubmit({
          product_id: testPrice.product_stripe_id || "",
          coupon_id: val.couponCode || "",
          email: val.email || "",
          name: val.name || "",
          phone_number: `+${val.countryCode} ${val.phoneNumber || ""}`,
          return_url: `${process.env.NEXT_PUBLIC_APP_URL}/diagnostic-tests/${categoryId}/${testId}/checkout`,
          test_id: testId,
        });
      }}
    />
  );
};

export default () => (
  <BloodTestProvider>
    <BloodTestCheckoutPage />
  </BloodTestProvider>
);
