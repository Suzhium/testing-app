import ShowIf from "@/components/show-if";
import NavbarCheckout from "@/pages/(authenticated)/navbar-checkout";

import type { CheckoutProps } from "../interface";
import styles from "./Checkout.module.scss";
import CheckoutDelivery from "./components/delivery/CheckoutDelivery";
import CheckoutPayment from "./components/payment/CheckoutPayment";

const CheckoutDesktop: React.FC<CheckoutProps> = (props) => {
  const { step } = props;

  return (
    <div className={styles.checkout}>
      <NavbarCheckout />
      <ShowIf condition={step === "DELIVERY"}>
        <CheckoutDelivery {...props} />
      </ShowIf>
      <ShowIf condition={step === "PAYMENT"}>
        <CheckoutPayment {...props} />
      </ShowIf>
    </div>
  );
};

export default CheckoutDesktop;
