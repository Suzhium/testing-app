import clsx from "clsx";

import { formatMoney } from "@/lib/currency";

import type { CheckoutProps } from "../../interface";
import styles from "./Price.module.scss";

const Price: React.FC<CheckoutProps> = (props) => {
  const { shop, totalShipping, totalMembershipDiscount, totalOriginalPrice, currency } = props;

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
    <div className={styles.price}>
      <span className={styles.price__header}>Price Details</span>
      {calculations
        .filter((c) => c.price > 0)
        .map((calculation) => (
          <div
            key={calculation.text}
            className={clsx(styles.price__calculation, calculation.type === "cost" ? styles.calculation__cost : styles.calculation__discount)}
          >
            <span>{calculation.text}</span>
            <span>
              {calculation.type === "discount" && "-"}
              {currency}
              {formatMoney(calculation.price, shop.shopPolicy)}
            </span>
          </div>
        ))}
    </div>
  );
};

export default Price;
