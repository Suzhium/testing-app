import { useAtom } from "jotai";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { shopAtom, userAtom } from "@/atoms";
import { Async } from "@/components/async";
import CheckoutConfirmationDesktop from "@/components/checkout/confirmation/desktop/CheckoutConfirmation";
import CheckoutConfirmationMobile from "@/components/checkout/confirmation/mobile/CheckoutConfirmation";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import type { ICart } from "@/models";
import { usePaymentGetCartByIdQuery } from "@/query";

export function Component() {
  // State
  const [cart, setCart] = useState<ICart | null>(null);
  const [user] = useAtom(userAtom);
  const [shop] = useAtom(shopAtom);
  const { id } = useParams();

  // Computed State
  const products = cart?.products?.filter((product) => product.category === "Product") || [];
  const services = cart?.products?.filter((product) => product.category === "Service") || [];

  const totalProductPrice = products.reduce((acc, cur) => acc + cur.final_price, 0) / 100.0;
  const totalProductMembershipDiscount = products.reduce((acc, cur) => acc + cur.original_price, 0) / 100.0;
  const totalServicePrice = services.reduce((acc, cur) => acc + cur.final_price, 0) / 100.0;
  const totalServiceMembershipDiscount = services.reduce((acc, cur) => acc + cur.original_price, 0) / 100.0;
  const totalShipping = (cart?.shipping || []).reduce((acc, val) => acc + val.amount_cents, 0) / 100.0;
  const totalDiscount = (cart?.discounts || []).reduce((acc, val) => acc + val.amount_cents, 0) / 100.0;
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

  // Query
  const getCartByIdQuery = usePaymentGetCartByIdQuery();

  const init = async () => {
    const res = await getCartByIdQuery.mutateAsync(id ?? "");

    setCart(res.data ?? null);
  };

  if (!id) return navigate("/cart");

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <CheckoutConfirmationMobile
          cart={cart}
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
          user={user}
          navigate={navigate}
          shop={shop}
        />
      </ShowIf>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <CheckoutConfirmationDesktop
          cart={cart}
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
          user={user}
          navigate={navigate}
          shop={shop}
        />
      </ShowIf>
    </Async>
  );
}
