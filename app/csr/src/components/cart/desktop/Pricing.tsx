import clsx from "clsx";

import amex from "@/assets/cart/amex.svg";
import mastercard from "@/assets/cart/mastercard.svg";
import paypal from "@/assets/cart/paypal.svg";
import unionpay from "@/assets/cart/unionpay.svg";
import visa from "@/assets/cart/visa.svg";
import type { IShopAtom } from "@/atoms";
import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import styles from "./Pricing.module.scss";

interface PricingProps {
  totalItems: number;
  totalPrice: number;
  totalOriginalPrice: number;
  totalShipping: number;
  totalDiscount: number;
  totalMembershipDiscount: number;
  additionalCalculations?: { text: string; price: number; type: string }[];
  handleCheckout: () => Promise<void>;
  isLoading: boolean;
  shop: IShopAtom;
}

export default function Pricing({
  totalItems,
  totalOriginalPrice,
  totalPrice,
  totalDiscount,
  totalShipping,
  totalMembershipDiscount = 0,
  additionalCalculations = [],
  isLoading,
  handleCheckout,
  shop,
}: PricingProps) {
  const calculations = [
    {
      text: `Items Total (${totalItems} Items)`,
      price: totalOriginalPrice,
      type: "cost",
    },
    {
      text: "Membership Discount",
      price: totalMembershipDiscount,
      type: "discount",
    },
    {
      text: "Shipping",
      price: totalShipping,
      type: "cost",
    },

    ...additionalCalculations,
  ];

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);
  const paymentMethods = [visa, mastercard, paypal, amex, unionpay];

  return (
    <div className={styles.pricing}>
      <div className={styles.pricing__calculations}>
        {calculations
          .filter((c) => Boolean(c))
          .map((calculation) => {
            if (calculation.price === 0) {
              return null;
            }

            return (
              <div
                key={calculation.text}
                className={clsx(styles.pricing__calculation, calculation.type === "discount" ? styles.pricing__discount : styles.pricing__cost)}
              >
                <span>{calculation.text}</span>
                <span>
                  {calculation.type === "discount" && "-"}
                  {currency}
                  {formatMoney(Math.abs(calculation.price), shop.shopPolicy)}
                </span>
              </div>
            );
          })}
      </div>
      <div className={clsx(styles.pricing__total, styles.total)}>
        <span className={styles.total__text}>Total</span>
        <div className={styles.total__pricing}>
          <span className={styles.total__price}>
            {currency}
            {formatMoney(totalPrice, shop.shopPolicy)}
          </span>
          <ShowIf condition={totalDiscount > 0}>
            <span className={styles.total__saving}>
              Saved {currency}
              {formatMoney(Math.abs(totalDiscount) + Math.abs(totalMembershipDiscount), shop.shopPolicy)}
            </span>
          </ShowIf>
        </div>
      </div>
      <Button onClick={handleCheckout} type="submit" className={styles.pricing__button} disabled={isLoading}>
        Check Out
      </Button>
      <span className={styles.pricing__weAccept}>We accept</span>
      <div className={styles.pricing__paymentMethods}>
        {paymentMethods.map((paymentMethod) => (
          <img key={paymentMethod} src={paymentMethod} alt={paymentMethod} />
        ))}
      </div>
    </div>
  );
}
