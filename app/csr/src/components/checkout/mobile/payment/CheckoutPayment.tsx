import * as Popover from "@radix-ui/react-popover";
import { ElementsConsumer, PaymentElement } from "@stripe/react-stripe-js";
import { CheckIcon, ChevronDown, CreditCardIcon } from "lucide-react";

import type { CheckoutPaymentProps } from "@/components/checkout/interface";
import { CardIcon } from "@/components/common/card-icon";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import type { CardBrand } from "@/types";

import styles from "./CheckoutPayment.module.scss";

const CheckoutPayment: React.FC<CheckoutPaymentProps> = (props) => {
  const { shop, isPopoverOpen, paymentMethod, setIsPopoverOpen, handleSubmit, setSelectedPaymentMethod } = props;

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  return (
    <Popover.Root open={isPopoverOpen}>
      <ElementsConsumer>
        {({ stripe, elements }) => {
          return (
            <form onSubmit={handleSubmit(stripe, elements)}>
              <div className={styles.checkoutPayment}>
                <div className={styles.checkoutPayment__content}>
                  <span className={styles.checkoutPayment__title}>Total Amount</span>
                  <span className={styles.checkoutPayment__price}>
                    {convertISOCurrencyToSymbol(currency)}
                    {formatMoney((shop.stripe.amountCents || 0) / 100, shop.shopPolicy)}
                  </span>
                  <div className={styles.checkoutPayment__card_details}>
                    <ShowIf condition={paymentMethod.paymentMethods.length > 0}>
                      <div className={styles.checkoutPayment__card_details_caption}>Pay with</div>
                      <div className={styles.space_mt_2} />
                      <Popover.Trigger asChild onClick={() => setIsPopoverOpen(true)}>
                        <div>
                          <ShowIf condition={!!shop.stripe.selectedPaymentMethod}>
                            <div className={styles.checkoutPayment__card_details}>
                              <div className={styles.checkoutPayment__card}>
                                <CardIcon
                                  brand={shop.stripe.selectedPaymentMethod?.brand as CardBrand}
                                  className={styles.checkoutPayment__card_brand}
                                />
                                <div className={styles.checkoutPayment__card_digits}>**** {shop.stripe.selectedPaymentMethod?.lastDigits}</div>
                                <ChevronDown className={styles.checkoutPayment__card_icon} />
                              </div>
                            </div>
                          </ShowIf>
                          <ShowIf condition={!shop.stripe.selectedPaymentMethod}>
                            <div className={styles.checkoutPayment__pay_with_popover_credit_or_debit_card_trigger}>
                              <CreditCardIcon className={styles.checkoutPayment__pay_with_popover_credit_or_debit_card_trigger_icon} />
                              <div className={styles.checkoutPayment__pay_with_popover_credit_or_debit_card_trigger_label}>Credit or Debit Card</div>
                              <ChevronDown className={styles.checkoutPayment__card_icon} />
                            </div>
                          </ShowIf>
                        </div>
                      </Popover.Trigger>
                      <div className={styles.space_mt_5} />
                    </ShowIf>

                    <ShowIf condition={paymentMethod.paymentMethods.length === 0 || !shop.stripe.selectedPaymentMethod}>
                      <div className={styles.checkoutPayment__card_details_caption}>Card Details</div>
                      <div className={styles.space_mt_2} />
                      <PaymentElement />
                    </ShowIf>
                  </div>
                  <div className={styles.checkoutPayment__button_container}>
                    <button type="submit" className={styles.checkoutPayment__button}>
                      Pay {convertISOCurrencyToSymbol(currency)}
                      {formatMoney((shop.stripe.amountCents || 0) / 100, shop.shopPolicy)}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          );
        }}
      </ElementsConsumer>

      <Popover.Portal>
        <Popover.Content className={styles.checkoutPayment__pay_with_popover}>
          {paymentMethod.paymentMethods.map((method) => {
            return (
              <div key={method.id} className={styles.checkoutPayment__pay_with_popover_cards}>
                <div
                  className={
                    shop.stripe.selectedPaymentMethod?.id === method.id
                      ? styles.checkoutPayment__pay_with_popover_card_selected
                      : styles.checkoutPayment__pay_with_popover_card
                  }
                  onClick={() => {
                    setSelectedPaymentMethod(method);
                    setIsPopoverOpen(false);
                  }}
                >
                  <CardIcon brand={method.brand as CardBrand} className={styles.checkoutPayment__card_brand} />
                  <div className={styles.checkoutPayment__card_digits}>**** {method.lastDigits}</div>
                  <ShowIf condition={shop.stripe.selectedPaymentMethod?.id === method.id}>
                    <CheckIcon className={styles.checkoutPayment__card_icon} />
                  </ShowIf>
                </div>
              </div>
            );
          })}

          <div className={styles.checkoutPayment__pay_with_popover_caption}>Add Payment Method</div>
          <div
            className={styles.checkoutPayment__pay_with_popover_credit_or_debit_card}
            onClick={() => {
              setSelectedPaymentMethod(null);
              setIsPopoverOpen(false);
            }}
          >
            Credit or Debit Card
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default CheckoutPayment;
