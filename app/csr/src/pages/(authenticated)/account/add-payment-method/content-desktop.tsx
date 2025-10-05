import { ElementsConsumer, PaymentElement } from "@stripe/react-stripe-js";
import type { FC } from "react";

import ZoraIcon from "@/assets/logo/zora.svg";
import { Button } from "@/components/common/button";

import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentDesktop: FC<ContentProps> = (props) => {
  const { handleSubmit, isLoading, intent, shop } = props;

  return (
    <ElementsConsumer>
      {({ stripe, elements }) => {
        return (
          <form onSubmit={handleSubmit(stripe, elements)}>
            <div className={styles.membership_payment_method_desktop__navbar}>
              <img className={styles.membership_payment_method_desktop__navbar_logo} src={ZoraIcon} alt="Zora Logo" />
              <div className={styles.membership_payment_method_desktop__navbar_divider} />
              <div className={styles.membership_payment_method_desktop__navbar_name}>Payment Method</div>
            </div>
            <div className={styles.membership_payment_method_desktop__content}>
              <div className={styles.membership_payment_method_desktop__header}>Total Amount</div>
              <div className={styles.membership_payment_method_desktop__total}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney(0, shop.shopPolicy)}
              </div>
              <hr className={styles.divider} />

              <div className={styles.membership_payment_method_desktop__card_details}>
                <div className={styles.membership_payment_method_desktop__card_details_caption}>Card Details</div>
                <div className={styles.space_mt_2} />
                <PaymentElement />

                <div className={styles.space_mt_2} />

                <div className={styles.space_mt_5} />
                <div className={styles.membership_payment_method_desktop__payment_action}>
                  <Button size="lg" className={styles.membership_payment_method_desktop__payment_button} loading={isLoading}>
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
