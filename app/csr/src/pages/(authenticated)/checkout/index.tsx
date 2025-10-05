import { Elements } from "@stripe/react-stripe-js";
import { type Stripe, type StripeElements, loadStripe } from "@stripe/stripe-js";
import { useAtom } from "jotai";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { type PaymentMethod, countryAtom, countryCodeAtom, currencyAtom, languageAtom, paymentMethodAtom, subscriptionAtom, userAtom } from "@/atoms";
import { addressAtom } from "@/atoms/address";
import { shopAtom } from "@/atoms/shop";
import type { AddressModalType } from "@/components/account/desktop/sections/address/AddressModal";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { combineAddress } from "@/lib/address";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import type {
  Country,
  IPaymentPutCurrentCartDiscountRequest,
  IPaymentPutCurrentCartProductRequest,
  IPaymentPutCurrentCartShippingRequest,
} from "@/models";
import type { AddressType } from "@/models/address";
import {
  usePaymentCreatePaymentIntentMutation,
  usePaymentGetPaymentMethodsQuery,
  usePaymentPutCurrentCartQuery,
  usePaymentValidateProductCouponMutation,
} from "@/query";
import { useGetAddress } from "@/query/address/get-address";
import { useGetCountriesWithAccessToken } from "@/query/country/get-countries-with-access-token";
import { useGetLanguages } from "@/query/language/get-language";
import { env } from "@env";
import { toast } from "sonner";

const CheckoutDesktop = lazy(() => import("@/components/checkout/desktop/CheckoutDesktop"));
const CheckoutMobile = lazy(() => import("@/components/checkout/mobile/CheckoutMobile"));

export function Component() {
  // State
  const [step, setStep] = useState<"DELIVERY" | "PAYMENT">("DELIVERY");
  const [modalState, setModalState] = useState<AddressModalType>("HIDDEN");
  const [clientSecret] = useState<string>("");
  const [subscription] = useAtom(subscriptionAtom);
  const [paymentMethod] = useAtom(paymentMethodAtom);
  const [shop, setShop] = useAtom(shopAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [promoCode, setPromoCode] = useState<string>("");
  const [isPromoCodeValid, setIsPromoCodeValid] = useState<boolean | null>(null);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [addresses, setAddresses] = useAtom(addressAtom);
  const [address, setAddress] = useState<AddressType | null>(null);
  const [editedAddress, setEditedAddress] = useState<AddressType | null>(null);
  const [, setCountries] = useAtom(countryAtom);
  const [, setCurrencies] = useAtom(currencyAtom);
  const [, setLanguages] = useAtom(languageAtom);
  const [, setCountryCodes] = useAtom(countryCodeAtom);
  const [profile] = useAtom(userAtom);
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null);
  const isStripeLoaded = useRef(false);

  // Computed State
  const products = shop.cart?.products?.filter((product) => product.category === "Product") || [];
  const services = shop.cart?.products?.filter((product) => product.category === "Service") || [];

  const totalProductPrice = products.reduce((acc, cur) => acc + cur.final_price, 0) / 100.0;
  const totalProductMembershipDiscount = products.reduce((acc, cur) => acc + cur.original_price, 0) / 100.0;
  const totalServicePrice = services.reduce((acc, cur) => acc + cur.final_price, 0) / 100.0;
  const totalServiceMembershipDiscount = services.reduce((acc, cur) => acc + cur.original_price, 0) / 100.0;
  const totalShipping = (shop.cart?.shipping || []).reduce((acc, val) => acc + val.amount_cents, 0) / 100.0;
  const totalDiscount = (shop.cart?.discounts || []).reduce((acc, val) => acc + val.amount_cents, 0) / 100.0;
  const totalMembershipDiscount = totalProductPrice + totalServicePrice - totalProductMembershipDiscount - totalServiceMembershipDiscount;
  const totalPrice = totalProductPrice + totalServicePrice + totalShipping - totalDiscount;
  const totalOriginalPrice =
    (products.reduce((acc, cur) => acc + cur.original_price, 0) + services.reduce((acc, cur) => acc + cur.original_price, 0)) / 100.0;

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Queries
  const paymentCreatePaymentIntent = usePaymentCreatePaymentIntentMutation();
  const paymentValidateProductCoupon = usePaymentValidateProductCouponMutation();
  const paymentPutCurrentCart = usePaymentPutCurrentCartQuery();
  const getCountries = useGetCountriesWithAccessToken();
  const getLanguages = useGetLanguages();
  const getAddresses = useGetAddress();
  const getPaymentMethodsQuery = usePaymentGetPaymentMethodsQuery({ enabled: false });

  // Functions
  const updateShipping = async (address: AddressType | null) => {
    if (address) {
      setIsLoading(true);

      const products: IPaymentPutCurrentCartProductRequest[] = [];
      const discount: IPaymentPutCurrentCartDiscountRequest[] = [];
      const shipping: IPaymentPutCurrentCartShippingRequest[] = [];

      for (const p of shop.cart?.products ?? []) {
        if (p.country !== profile.preferences.SELECTED_COUNTRY) continue;

        products.push({
          product_id: p.product_id,
          price_id: p.price_id,
          quantity: p.quantity,
        });
      }

      for (const d of shop.cart?.discounts ?? []) {
        discount.push({
          code: d.code,
        });
      }

      shipping[0] = {
        name: address.recipient,
        amount_cents: shop.shopPolicy?.shipping_fee_cents ?? 0,
        currency: shop.shopPolicy?.currency ?? "",
        address_line1: combineAddress(address),
        address_line2: address.address,
        address_line3: "",
        coordinates: address.coordinates,
        country: address.country ?? "",
        postal_code: address.postal_code,
        recipient: address.recipient,
        phone_number: `+${address.phone_country_code} ${address.phone_number}`,
      };

      const res = await paymentPutCurrentCart.mutateAsync({
        discount,
        products,
        shipping,
      });

      setShop((prev) => ({ ...prev, cart: res.data }));
    }
  };

  const onContinue = async () => {
    try {
      setIsLoading(true);

      if (shop.cart?.amount_cents === 0) {
        const intent = await paymentCreatePaymentIntent.mutateAsync({
          payment_method_id: null,
          return_url: `${env.VITE_SSR_URL}/checkout/confirmation/${shop.cart?.id}`,
          email: profile.email,
        });

        return navigate(`/checkout/confirmation/${intent.data?.order_id}`);
      }
      if (!shop.stripe.clientSecret) await init();

      const intent = await paymentCreatePaymentIntent.mutateAsync({
        payment_method_id: null,
        return_url: `${env.VITE_SSR_URL}/checkout/confirmation/${shop.cart?.id}`,
        email: profile.email,
      });

      setShop(async (prev) => {
        const resolvedShop = await Promise.resolve(prev);
        return {
          ...resolvedShop,
          stripe: {
            ...resolvedShop.stripe,
            clientSecret: intent.data?.client_secret,
            amountCents: intent?.data.amount_cents,
            currency: intent?.data.currency,
          },
        };
      });

      setStep("PAYMENT");
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onApplyCode = async () => {
    try {
      setIsLoading(true);

      const validationResponse = await paymentValidateProductCoupon.mutateAsync({
        coupon_id: promoCode,
      });

      setIsPromoCodeValid(validationResponse.data?.is_valid || false);

      if (!validationResponse.data?.is_valid) return;

      const products: IPaymentPutCurrentCartProductRequest[] = [];
      const discount: IPaymentPutCurrentCartDiscountRequest[] = [];
      const shipping: IPaymentPutCurrentCartShippingRequest[] = [];

      for (const p of shop.cart?.products ?? []) {
        if (p.country !== profile.preferences.SELECTED_COUNTRY) continue;

        products.push({
          product_id: p.product_id,
          price_id: p.price_id,
          quantity: p.quantity,
        });
      }

      discount.push({ code: promoCode });

      for (const s of shop.cart?.shipping ?? []) {
        shipping[0] = {
          name: s.name,
          amount_cents: s.amount_cents,
          currency: s.currency,
          address_line1: s.address_line1,
          address_line2: s.address_line2,
          address_line3: s.address_line3,
          coordinates: s.coordinates,
          country: s.country,
          postal_code: s.postal_code,
          recipient: s.recipient,
          phone_number: s.phone_number,
        };
      }

      if ((shop.cart?.shipping?.length === 0 || !shop.cart?.shipping[0]?.name) && addresses.length > 0 && !!addresses[0]) {
        shipping[0] = {
          name: addresses[0].recipient,
          amount_cents: shop.shopPolicy?.shipping_fee_cents ?? 0,
          currency: shop.shopPolicy?.currency ?? "",
          address_line1: combineAddress(addresses[0]),
          address_line2: addresses[0].address,
          address_line3: "",
          coordinates: addresses[0].coordinates,
          country: addresses[0].country ?? "",
          postal_code: addresses[0].postal_code,
          recipient: addresses[0].recipient,
          phone_number: `+${addresses[0].phone_country_code} ${addresses[0].phone_number}`,
        };
      }

      const res = await paymentPutCurrentCart.mutateAsync({
        discount,
        products,
        shipping,
      });

      setShop((prev) => ({ ...prev, cart: res.data }));
    } catch (_e) {
      setIsPromoCodeValid(false);
    } finally {
      setIsLoading(false);
    }
  };

  const onChangePromoCode = (e: React.FormEvent<HTMLInputElement>) => {
    setIsPromoCodeValid(null);
    setPromoCode(e.currentTarget.value.toUpperCase());
  };

  const setSelectedPaymentMethod = (value: PaymentMethod | null) => {
    setShop(async (prev) => {
      const resolvedShop = await Promise.resolve(prev);

      return {
        ...resolvedShop,
        stripe: {
          ...resolvedShop.stripe,
          selectedPaymentMethod: value,
        },
      };
    });
  };

  const handleSubmit = (stripe: Stripe | null, elements: StripeElements | null) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsLoading(true);

    try {
      if (!shop.stripe.selectedPaymentMethod) {
        if (!shop.stripe.amountCents || shop.stripe.amountCents === 0) {
          const result = await stripe.confirmSetup({
            elements,
            confirmParams: {
              return_url: `${env.VITE_SSR_URL}/cart`,
            },
            redirect: "if_required",
          });

          if (result.error) {
            toast.error(result.error.message);
            return console.error(result.error.message);
          }

          const paymentMethods = await getPaymentMethodsQuery.refetch();

          if (paymentMethods.data?.data.payment_methods.length === 0) {
            return console.error("No payment methods found");
          }

          await paymentCreatePaymentIntent.mutateAsync({
            payment_method_id: shop.stripe.selectedPaymentMethod ?? paymentMethods.data?.data.payment_methods[0]?.id ?? "",
            return_url: `${env.VITE_SSR_URL}/checkout/confirmation/${shop.cart?.id}`,
            email: profile.email,
          });

          navigate(`/checkout/confirmation/${shop.cart?.id}`, { state: { shop } });
        } else {
          const result = await stripe.confirmPayment({
            elements,
            confirmParams: {
              return_url: `${env.VITE_SSR_URL}/checkout/confirmation/${shop.cart?.id}`,
            },
          });

          if (result.error) {
            toast.error(result.error.message);
            return console.error(result.error.message);
          }

          navigate(`/checkout/confirmation/${shop.cart?.id}`, { state: { shop } });
        }
      } else {
        await paymentCreatePaymentIntent.mutateAsync({
          payment_method_id: shop.stripe.selectedPaymentMethod.id,
          return_url: `${env.VITE_SSR_URL}/checkout/confirmation/${shop.cart?.id}`,
          email: profile.email,
        });

        navigate(`/checkout/confirmation/${shop.cart?.id}`, { state: { shop, email: profile.email } });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCountries = async () => {
    const countries = (await getCountries.mutateAsync()).data || [];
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
        label: `+${country.phone_code}`,
        value: country.phone_code,
      })),
    );

    return countries;
  };

  const fetchLanguages = async () => {
    const languages = (await getLanguages.mutateAsync()).data || {};

    setLanguages(
      Object.entries(languages).map(([key, value]) => ({
        label: key,
        value: value as string,
      })),
    );

    return languages;
  };

  const fetchAddresses = async () => {
    const addresses = (await getAddresses.mutateAsync({})).data || [];
    if (addresses[0]) {
      setAddresses(addresses);
    }

    return addresses;
  };

  const handleSelectAddress = (address: AddressType) => {
    setAddress(address);
  };

  const init = async () => {
    const [intent] = await Promise.all([
      paymentCreatePaymentIntent.mutateAsync({
        payment_method_id: null,
        return_url: `${env.VITE_SSR_URL}/checkout/confirmation/${shop.cart?.id}`,
        email: profile.email,
      }),
      fetchCountries(),
      fetchLanguages(),
      fetchAddresses(),
    ]);

    setShop(async (prev) => {
      const resolvedShop = await Promise.resolve(prev);
      return {
        ...resolvedShop,
        stripe: {
          ...resolvedShop.stripe,
          clientSecret: intent.data?.client_secret,
          amountCents: intent?.data.amount_cents,
          currency: intent?.data.currency,
        },
      };
    });
    if (!address && addresses.length > 0) {
      setAddress(addresses[0] || null);
      updateShipping(addresses[0] || null);
    }

    if (paymentMethod.paymentMethods.length > 0) {
      setSelectedPaymentMethod(paymentMethod.paymentMethods[0] || null);
    }
  };

  useEffect(() => {
    if (isStripeLoaded.current) return;

    setStripePromise(loadStripe(subscription.stripe.publishableKey));
    isStripeLoaded.current = true;
  }, []);

  return (
    <Async request={init} skeleton={<Spin />}>
      {" "}
      <Elements stripe={stripePromise} options={{ clientSecret: shop?.stripe?.clientSecret || undefined }}>
        <ShowIf condition={breakpoint > Breakpoints.sm}>
          <Suspense fallback={<Spin />}>
            <CheckoutDesktop
              step={step}
              setStep={setStep}
              clientSecret={clientSecret}
              stripePromise={stripePromise}
              navigate={navigate}
              paymentMethod={paymentMethod}
              shop={shop}
              setShop={setShop}
              isLoading={isLoading}
              onContinue={onContinue}
              onApplyCode={onApplyCode}
              onChangePromoCode={onChangePromoCode}
              promoCode={promoCode}
              isPromoCodeValid={isPromoCodeValid}
              products={products}
              services={services}
              totalProductPrice={totalProductPrice}
              totalProductMembershipDiscount={totalProductMembershipDiscount}
              totalServicePrice={totalServicePrice}
              totalServiceMembershipDiscount={totalServiceMembershipDiscount}
              totalShipping={totalShipping}
              totalDiscount={totalDiscount}
              totalMembershipDiscount={totalMembershipDiscount}
              totalPrice={totalPrice}
              totalOriginalPrice={totalOriginalPrice}
              currency={currency}
              isPopoverOpen={isPopoverOpen}
              setIsPopoverOpen={setIsPopoverOpen}
              handleSubmit={handleSubmit}
              setSelectedPaymentMethod={setSelectedPaymentMethod}
              addresses={addresses}
              address={address}
              modalState={modalState}
              setModalState={setModalState}
              setAddresses={setAddresses}
              setAddress={setAddress}
              editedAddress={editedAddress}
              setEditedAddress={setEditedAddress}
              handleSelectAddress={handleSelectAddress}
              updateShipping={updateShipping}
            />
          </Suspense>
        </ShowIf>
        <ShowIf condition={breakpoint <= Breakpoints.sm}>
          <Suspense fallback={<Spin />}>
            <CheckoutMobile
              step={step}
              setStep={setStep}
              clientSecret={clientSecret}
              stripePromise={stripePromise}
              navigate={navigate}
              paymentMethod={paymentMethod}
              shop={shop}
              setShop={setShop}
              isLoading={isLoading}
              onContinue={onContinue}
              onApplyCode={onApplyCode}
              onChangePromoCode={onChangePromoCode}
              promoCode={promoCode}
              isPromoCodeValid={isPromoCodeValid}
              products={products}
              services={services}
              totalProductPrice={totalProductPrice}
              totalProductMembershipDiscount={totalProductMembershipDiscount}
              totalServicePrice={totalServicePrice}
              totalServiceMembershipDiscount={totalServiceMembershipDiscount}
              totalShipping={totalShipping}
              totalDiscount={totalDiscount}
              totalMembershipDiscount={totalMembershipDiscount}
              totalPrice={totalPrice}
              totalOriginalPrice={totalOriginalPrice}
              currency={currency}
              isPopoverOpen={isPopoverOpen}
              setIsPopoverOpen={setIsPopoverOpen}
              handleSubmit={handleSubmit}
              setSelectedPaymentMethod={setSelectedPaymentMethod}
              addresses={addresses}
              address={address}
              modalState={modalState}
              setModalState={setModalState}
              setAddresses={setAddresses}
              setAddress={setAddress}
              editedAddress={editedAddress}
              setEditedAddress={setEditedAddress}
              handleSelectAddress={handleSelectAddress}
              updateShipping={updateShipping}
            />
          </Suspense>
        </ShowIf>{" "}
      </Elements>
    </Async>
  );
}
