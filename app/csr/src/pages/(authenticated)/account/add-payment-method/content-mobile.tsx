import { ElementsConsumer, PaymentElement } from "@stripe/react-stripe-js";
import { ArrowLeft } from "lucide-react";
import type { FC } from "react";

import { Button } from "@/components/common/button";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = (props) => {
  const { handleSubmit, goBack, isLoading, intent, shop } = props;

  return (
    <ElementsConsumer>
      {({ stripe, elements }) => {
        return (
          <form onSubmit={handleSubmit(stripe, elements)}>
            <div className={styles.membership_payment_method_mobile__navbar}>
              <ArrowLeft onClick={goBack} className={styles.membership_payment_method_mobile__close} />
              <div className={styles.membership_payment_method_mobile__navbar_name}>Payment Method</div>
            </div>

            <div className={styles.membership_payment_method_mobile__content}>
              <div className={styles.membership_payment_method_mobile__header}>Total Amount</div>
              <div className={styles.membership_payment_method_mobile__total}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney(0, shop.shopPolicy)}
              </div>
              <hr className={styles.divider} />
              <div className={styles.membership_payment_method_mobile__card_details}>
                <PaymentElement />

                <div className={styles.space_mt_64} />
                <div className={styles.membership_payment_method_mobile__payment_action}>
                  <div className={styles.space_mt_2} />
                  <Button size="lg" className={styles.membership_payment_method_mobile__payment_button} loading={isLoading}>
                    {!intent && "Add Card"}
                    {intent === "course-reactivation" && "Add Card To Reactivate"}
                  </Button>
                </div>
              </div>
            </div>
          </form>
        );
      }}
    </ElementsConsumer>
  );
};
