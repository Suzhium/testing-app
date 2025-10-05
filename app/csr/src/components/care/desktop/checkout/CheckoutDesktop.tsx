import { Suspense, lazy } from "react";

import ShowIf from "@/components/show-if";
import NavbarCheckout from "@/pages/(authenticated)/navbar-checkout";

import type { CheckoutProps } from "../../interface";
import styles from "./Checkout.module.scss";

const CheckoutInformation = lazy(() => import("./components/CheckoutInformation"));
const PriceDetails = lazy(() => import("./components/PriceDetails"));
const CheckoutPayment = lazy(() => import("./components/CheckoutPayment"));

export default function CheckoutDesktop(props: CheckoutProps) {
  const { step } = props;

  return (
    <div className={styles.checkout}>
      <NavbarCheckout />
      <div className={styles.checkout__content}>
        <ShowIf condition={step === "INFORMATION"}>
          <div className={styles.checkout__information}>
            <Suspense>
              <CheckoutInformation {...props} />
              <PriceDetails {...props} />
            </Suspense>
          </div>
        </ShowIf>
        <ShowIf condition={step === "PAYMENT"}>
          <Suspense>
            <CheckoutPayment {...props} />
          </Suspense>
        </ShowIf>
      </div>
    </div>
  );
}
