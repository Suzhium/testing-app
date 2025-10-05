import { useAtom } from "jotai";
import { uniqBy } from "lodash-es";
import { Suspense, lazy, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useDebounceCallback } from "usehooks-ts";

import { paymentMethodAtom, subscriptionAtom, tokenAtom, userAtom } from "@/atoms";
import { addressAtom } from "@/atoms/address";
import { DEFAULT_SHOP_ATOM, type IShopAtom, shopAtom } from "@/atoms/shop";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { combineAddress } from "@/lib/address";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import { getStorage, setStorage } from "@/lib/jotai";
import type {
  ICartProduct,
  IPaymentPutCurrentCartDiscountRequest,
  IPaymentPutCurrentCartProductRequest,
  IPaymentPutCurrentCartShippingRequest,
  IProduct,
} from "@/models";
import {
  usePaymentDeleteCurrentCartQuery,
  usePaymentGetConfigQuery,
  usePaymentGetCurrentCartQuery,
  usePaymentGetPaymentMethodsQuery,
  usePaymentGetProductRecommendationQuery,
  usePaymentPutCurrentCartQuery,
} from "@/query";
import { useGetAddress } from "@/query/address/get-address";

const CartDesktop = lazy(() => import("@/components/cart/desktop/CartDesktop"));
const CartMobile = lazy(() => import("@/components/cart/mobile/CartMobile"));

export function Component() {
  // State
  const [shop, setShop] = useAtom(shopAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [, setPayment] = useAtom(subscriptionAtom);
  const [, setPaymentMethod] = useAtom(paymentMethodAtom);
  const [addresses, setAddresses] = useAtom(addressAtom);
  const [user] = useAtom(userAtom);
  const [token] = useAtom(tokenAtom);
  const [recommendations, setRecommendations] = useState<IProduct[]>([]);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Query
  const paymentGetProductRecommendation = usePaymentGetProductRecommendationQuery();
  const paymentPutCurrentCart = usePaymentPutCurrentCartQuery();
  const paymentDeleteCurrentCart = usePaymentDeleteCurrentCartQuery();
  const paymentConfigQuery = usePaymentGetConfigQuery();
  const paymentMethodsQuery = usePaymentGetPaymentMethodsQuery({ enabled: false });
  const paymentGetCurrentCartQuery = usePaymentGetCurrentCartQuery({ enabled: false });
  const getAddresses = useGetAddress();

  // Computed state
  const totalItems = shop.cart?.products?.reduce((acc, cur) => acc + cur.quantity, 0) || 0;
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

  const handleAddToCart = async (product: ICartProduct, priceID: string, quantity: number, executionTime: number) => {
    const shop = getStorage<IShopAtom>("shop", DEFAULT_SHOP_ATOM, "local_storage");

    let products: IPaymentPutCurrentCartProductRequest[] = [];
    const discount: IPaymentPutCurrentCartDiscountRequest[] = [];
    const shipping: IPaymentPutCurrentCartShippingRequest[] = [];

    for (const product of shop.cart?.products ?? []) {
      if (product.country !== user.preferences.SELECTED_COUNTRY) continue;

      products.push({
        product_id: product.product_id,
        price_id: product.price_id,
        quantity: product.quantity,
      });
    }

    const productIndex = products.findIndex((p) => p.product_id === product.product_id);
    if (productIndex > -1 && products[productIndex]) {
      if (quantity === 0) {
        products.splice(productIndex, 1);
      } else {
        products[productIndex].quantity = quantity;
      }
    } else {
      products.push({
        product_id: product.product_id,
        price_id: priceID,
        quantity,
      });
    }

    products = uniqBy(products, (p) => `${p.product_id}-${p.price_id}`);

    for (const d of shop.cart?.discounts ?? []) {
      discount.push({ code: d.code });
    }

    for (const s of shop.cart?.shipping ?? []) {
      shipping.push({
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
      });
    }

    if ((shop.cart?.shipping?.length === 0 || !shop.cart?.shipping[0]?.name) && addresses.length > 0 && !!addresses[0]) {
      shipping.push({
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
      });
    }

    // Update shop cart
    const newProducts: ICartProduct[] = [];
    for (const p1 of products) {
      for (const p2 of shop.cart?.products ?? []) {
        if (p1.product_id === p2.product_id) {
          newProducts.push({ ...p2, quantity: p1.quantity });
        }
      }
    }

    setShop({ ...shop, cart: shop.cart ? { ...shop.cart, products: newProducts } : null });

    let isSuccessful = false;
    while (!isSuccessful) {
      try {
        if (executionTime < getStorage<number>("latestExecutionTime", 0, "local_storage")) {
          break;
        }

        setStorage("latestExecutionTime", executionTime, "local_storage");
        const res = await paymentPutCurrentCart.mutateAsync({ discount, products, shipping });

        if (executionTime >= getStorage<number>("latestExecutionTime", 0, "local_storage")) {
          setShop({ ...shop, cart: res.data });
        }

        isSuccessful = true;
      } catch (e) {
        console.error("Failed to add to cart", e);
        isSuccessful = false;
      }
    }
  };

  const debouncedHandleAddToCart = useDebounceCallback(handleAddToCart, 500);

  const handleDeleteFromCart = async (items: ICartProduct[]) => {
    let products: IPaymentPutCurrentCartProductRequest[] = [];
    const discount: IPaymentPutCurrentCartDiscountRequest[] = [];
    const shipping: IPaymentPutCurrentCartShippingRequest[] = [];

    for (const p of shop.cart?.products ?? []) {
      if (p.country !== user.preferences.SELECTED_COUNTRY) continue;

      products.push({
        product_id: p.product_id,
        price_id: p.price_id,
        quantity: p.quantity,
      });
    }

    products = products.filter((p) => !items.find((i) => i.product_id === p.product_id));

    for (const d of shop.cart?.discounts ?? []) {
      discount.push({ code: d.code });
    }

    for (const s of shop.cart?.shipping ?? []) {
      shipping.push({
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
      });
    }

    if ((shop.cart?.shipping?.length === 0 || !shop.cart?.shipping[0]?.name) && addresses.length > 0 && !!addresses[0]) {
      shipping.push({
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
      });
    }

    const res = await paymentPutCurrentCart.mutateAsync({ discount, products, shipping });

    setShop((prev) => ({ ...prev, cart: res.data }));
  };

  const handleClearCart = async () => {
    try {
      await paymentDeleteCurrentCart.mutateAsync();
    } catch (e) {
      console.error("Failed to clear cart", e);
    }
    setShop((prev) => ({ ...prev, cart: null }));
  };

  const handleCheckout = async () => {
    try {
      setIsLoading(true);

      if (shop.cart?.amount_cents === 0) {
        return navigate("/checkout");
      }

      if (token.role === "user") {
        const addresses = await getAddresses.mutateAsync({});

        if (addresses.data.length > 0) {
          setAddresses(addresses.data);
        }

        navigate("/checkout");
        return;
      }

      navigate("/guest/address");
    } catch {
      toast.error("Failed to checkout cart");
    } finally {
      setIsLoading(false);
    }
  };

  const init = async () => {
    const [paymentConfig, paymentMethods, cart, productRecommendations] = await Promise.all([
      paymentConfigQuery.mutateAsync(user.preferences.SELECTED_COUNTRY ?? "SGP"),
      paymentMethodsQuery.refetch(),
      paymentGetCurrentCartQuery.refetch(),
      paymentGetProductRecommendation.mutateAsync({
        productId: shop.productList?.length > 0 ? (shop.productList[0]?.id ?? "") : "",
        country: user.preferences.SELECTED_COUNTRY,
      }),
    ]);

    setPayment((prev) => ({
      ...prev,
      stripe: {
        publishableKey: paymentConfig.data?.publishable_key || "",
      },
    }));

    const paymentMethodsPayload = (paymentMethods.data?.data?.payment_methods || []).map((method) => ({
      id: method.id,
      brand: method.brand,
      lastDigits: method.last_digits,
      expMonth: method.exp_month,
      expYear: method.exp_year,
      country: method.country,
      issuer: method.issuer,
      funding: method.funding,
    }));

    if (token.role === "user") {
      setPaymentMethod((prev) => ({ ...prev, paymentMethods: paymentMethodsPayload }));
    } else {
      setPaymentMethod((prev) => ({ ...prev, paymentMethods: [] }));
    }

    setShop(async (prev) => {
      const resolvedShop = await Promise.resolve(prev);

      return {
        ...resolvedShop,
        stripe: {
          publishableKey: paymentConfig.data?.publishable_key || "",
          clientSecret: null,
          paymentMethodId: paymentMethodsPayload.length > 0 && paymentMethodsPayload[0] ? paymentMethodsPayload[0].id : null,
          currency: null,
          amountCents: null,
          selectedPaymentMethod: null,
        },
        cart: cart.data?.data ?? null,
      };
    });

    setRecommendations(productRecommendations.data?.products ?? []);
  };

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <CartDesktop
            navigate={navigate}
            breakpoint={breakpoint}
            recommendations={recommendations}
            handleAddToCart={debouncedHandleAddToCart}
            handleDeleteFromCart={handleDeleteFromCart}
            shop={shop}
            products={products}
            services={services}
            totalItems={totalItems}
            totalPrice={totalPrice}
            totalOriginalPrice={totalOriginalPrice}
            totalDiscount={totalDiscount}
            totalShipping={totalShipping}
            totalMembershipDiscount={totalMembershipDiscount}
            currency={currency}
            handleClearCart={handleClearCart}
            isLoading={isLoading}
            handleCheckout={handleCheckout}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        {" "}
        <Suspense>
          <CartMobile
            navigate={navigate}
            breakpoint={breakpoint}
            recommendations={recommendations}
            handleAddToCart={debouncedHandleAddToCart}
            handleDeleteFromCart={handleDeleteFromCart}
            shop={shop}
            products={products}
            services={services}
            totalItems={totalItems}
            totalPrice={totalPrice}
            totalOriginalPrice={totalOriginalPrice}
            totalDiscount={totalDiscount}
            totalShipping={totalShipping}
            totalMembershipDiscount={totalMembershipDiscount}
            currency={currency}
            handleClearCart={handleClearCart}
            isLoading={isLoading}
            handleCheckout={handleCheckout}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
