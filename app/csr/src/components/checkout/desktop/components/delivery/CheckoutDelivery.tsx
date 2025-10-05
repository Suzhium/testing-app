import type { CheckoutProps } from "@/components/checkout/interface";

import styles from "./CheckoutDelivery.module.scss";
import { Address, Items, Pricing, Promo } from "./index";

const CheckoutDelivery: React.FC<CheckoutProps> = (props) => {
  const { shop } = props;

  return (
    <div className={styles.checkoutDelivery}>
      <div className={styles.left}>
        <Address {...props} />
        <Items products={shop.cart?.products || []} shop={shop} />
      </div>
      <div className={styles.right}>
        <Promo {...props} />
        <Pricing {...props} />
      </div>
    </div>
  );
};

export default CheckoutDelivery;
