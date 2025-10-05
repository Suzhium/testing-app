import clsx from "clsx";

import type { CheckoutProps } from "@/components/checkout/interface";
import ShowIf from "@/components/show-if";
import { formatMoney } from "@/lib/currency";

import styles from "./Pricing.module.scss";

const Pricing: React.FC<CheckoutProps> = (props) => {
  const { addresses, shop, onContinue, totalShipping, totalDiscount, totalMembershipDiscount, totalPrice, totalOriginalPrice, currency, address } =
    props;

  const additionalCalculations = (shop.cart?.discounts || []).map((discount) => ({
    text: discount.name,
    price: discount.amount_cents / 100,
    type: "discount",
  }));

  const calculations = [
    {
      text: `Items Total (${shop.cart?.total_quantity || 0} items)`,
      type: "cost",
      price: totalOriginalPrice,
    },
    {
      text: "Membership Discount",
      price: Math.abs(totalMembershipDiscount),
      type: "discount",
    },
    {
      text: "Shipping",
      type: "cost",
      price: totalShipping,
    },
    ...additionalCalculations,
  ];

  return (
    <div className={styles.pricing}>
      <span className={styles.pricing__title}>Price Details</span>
      <div className={clsx(styles.pricing__calculation, styles.calculation)}>
        {calculations
          .filter((c) => c.price > 0)
          .map((calculation) => (
            <div
              key={calculation.text}
              className={clsx(styles.calculation__section, calculation.type === "cost" ? styles.calculation__cost : styles.calculation__discount)}
            >
              <span className={styles.calculation__text}>{calculation.text}</span>
              <span className={styles.calculation__price}>
                {calculation.type === "discount" && "-"}
                {currency}
                {formatMoney(calculation.price, shop.shopPolicy)}
              </span>
            </div>
          ))}
      </div>
      <div className={clsx(styles.pricing__total, styles.total)}>
        <span className={styles.total__title}>Total</span>
        <div className={styles.total__pricing}>
          <span className={styles.total__cost}>
            {currency}
            {formatMoney(totalPrice, shop.shopPolicy)}
          </span>
          <ShowIf condition={Math.abs(totalDiscount) + Math.abs(totalMembershipDiscount) > 0}>
            <span className={styles.total__discount}>
              Saved {currency}
              {formatMoney(Math.abs(totalDiscount) + Math.abs(totalMembershipDiscount), shop.shopPolicy)}
            </span>
          </ShowIf>
        </div>
      </div>
      <button type="button" onClick={onContinue} className={styles.pricing__button} disabled={addresses.length === 0 || !address}>
        Continue to Payment
      </button>
    </div>
  );
};

export default Pricing;
