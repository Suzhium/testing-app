import { ArrowLeft, X } from "lucide-react";
import { lazy } from "react";

import ShowIf from "@/components/show-if";

import type { CheckoutProps } from "../../interface";
import Timer from "../Timer";
import styles from "./Checkout.module.scss";

const CheckoutInformation = lazy(() => import("./components/CheckoutInformation"));
const CheckoutPayment = lazy(() => import("./components/CheckoutPayment"));

export default function CheckoutMobile(props: CheckoutProps) {
  const { step, setStep, handleBack } = props;

  return (
    <div className={styles.checkout}>
      <div className={styles.checkout__header}>
        <ShowIf condition={step === "PAYMENT"}>
          <ArrowLeft onClick={() => setStep("INFORMATION")} className={styles.checkout__arrow} />
        </ShowIf>
        <span className={styles.checkout__title}>Checkout</span>
        <X onClick={handleBack} className={styles.checkout__close} />
      </div>
      <div className={styles.checkout__content}>
        <div className={styles.checkout__timer}>
          <Timer />
        </div>
        <ShowIf condition={step === "INFORMATION"}>
          <CheckoutInformation {...props} />
        </ShowIf>
        <ShowIf condition={step === "PAYMENT"}>
          <CheckoutPayment {...props} />
        </ShowIf>
      </div>
    </div>
  );
}
