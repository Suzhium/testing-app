import * as Popover from "@radix-ui/react-popover";
import { ElementsConsumer, PaymentElement } from "@stripe/react-stripe-js";
import { format } from "date-fns";
import { CheckIcon, ChevronDown, CreditCardIcon } from "lucide-react";
import moment from "moment";
import type { FC } from "react";

import ZoraIcon from "@/assets/logo/zora.svg";
import { Button } from "@/components/common/button";
import { CardIcon } from "@/components/common/card-icon";
import ShowIf from "@/components/show-if";
import type { CardBrand } from "@/types";

import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentDesktop: FC<ContentProps> = (props) => {
  const {
    handleSubmit,
    isPopoverOpen,
    setIsPopoverOpen,
    paymentMethod,
    isLoading,
    membershipPlaceholder,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    subscription,
  } = props;

  return (
    <Popover.Root open={isPopoverOpen}>
      <ElementsConsumer>
        {({ stripe, elements }) => {
          return (
            <form onSubmit={handleSubmit(stripe, elements)}>
              <div className={styles.membership_payment_method_desktop__navbar}>
                <img className={styles.membership_payment_method_desktop__navbar_logo} src={ZoraIcon} alt="Zora Logo" />
                <div className={styles.membership_payment_method_desktop__navbar_divider} />
                <div className={styles.membership_payment_method_desktop__navbar_name}>Checkout</div>
              </div>
              <div className={styles.membership_payment_method_desktop__content}>
                <div className={styles.membership_payment_method_desktop__header}>Total Amount</div>

                <div className={styles.membership_payment_method_desktop__total}>
                  <ShowIf condition={!membershipPlaceholder.applyFreeTrial}>
                    {membershipPlaceholder.totalPriceCurrency?.toUpperCase()}
                    {((membershipPlaceholder.totalPriceAmount || 0) / 100.0).toFixed(2)}
                  </ShowIf>
                  <ShowIf condition={membershipPlaceholder.applyFreeTrial}>
                    {membershipPlaceholder.totalPriceCurrency?.toUpperCase()}
                    {(0).toFixed(2)}
                  </ShowIf>
                </div>
                <hr className={styles.divider} />

                <div className={styles.membership_payment_method_desktop__card_details}>
                  <ShowIf condition={paymentMethod.paymentMethods.length > 0}>
                    <div className={styles.membership_payment_method_desktop__card_details_caption}>Pay with</div>
                    <div className={styles.space_mt_2} />
                    <Popover.Trigger asChild onClick={() => setIsPopoverOpen(true)}>
                      <div>
                        <ShowIf condition={!!selectedPaymentMethod}>
                          <div className={styles.membership_payment_method_desktop__card_details}>
                            <div className={styles.membership_payment_method_desktop__card}>
                              <CardIcon
                                brand={selectedPaymentMethod?.brand as CardBrand}
                                className={styles.membership_payment_method_desktop__card_brand}
                              />
                              <div className={styles.membership_payment_method_desktop__card_digits}>**** {selectedPaymentMethod?.lastDigits}</div>
                              <ChevronDown className={styles.membership_payment_method_desktop__card_icon} />
                            </div>
                          </div>
                        </ShowIf>
                        <ShowIf condition={!selectedPaymentMethod}>
                          <div className={styles.membership_payment_method_desktop__pay_with_popover_credit_or_debit_card_trigger}>
                            <CreditCardIcon
                              className={styles.membership_payment_method_desktop__pay_with_popover_credit_or_debit_card_trigger_icon}
                            />
                            <div className={styles.membership_payment_method_desktop__pay_with_popover_credit_or_debit_card_trigger_label}>
                              Credit or Debit Card
                            </div>
                            <ChevronDown className={styles.membership_payment_method_desktop__card_icon} />
                          </div>
                        </ShowIf>
                      </div>
                    </Popover.Trigger>
                    <div className={styles.space_mt_5} />
                  </ShowIf>

                  <ShowIf condition={paymentMethod.paymentMethods.length === 0 || !selectedPaymentMethod}>
                    <div className={styles.membership_payment_method_desktop__card_details_caption}>Card Details</div>
                    <div className={styles.space_mt_2} />
                    <PaymentElement />
                  </ShowIf>
                  <div className={styles.space_mt_2} />
                  <ShowIf condition={!membershipPlaceholder.applyFreeTrial}>
                    <div className={styles.membership_payment_method_desktop__subscription_notice}>
                      Your membership will automatically renew each year on {format(new Date(), "d MMMM")} using this payment method, unless you
                      decide to cancel. You will receive a notification one week before your payment is charged.
                    </div>
                  </ShowIf>
                  <ShowIf condition={membershipPlaceholder.applyFreeTrial}>
                    <div className={styles.membership_payment_method_desktop__subscription_notice}>
                      Your free trial is on us until {moment().add(subscription.freeTrialDuration, "days").format("DD/MM/YYYY")}. After that, your
                      selected payment method will be charged, unless you cancel before the trial period ends.
                    </div>
                  </ShowIf>

                  <div className={styles.space_mt_5} />
                  <div className={styles.membership_payment_method_desktop__payment_action}>
                    <Button size="lg" className={styles.membership_payment_method_desktop__payment_button} loading={isLoading}>
                      <ShowIf condition={!membershipPlaceholder.applyFreeTrial}>
                        Pay {membershipPlaceholder.totalPriceCurrency?.toUpperCase()}
                        {((membershipPlaceholder.totalPriceAmount || 0) / 100.0).toFixed(2)}
                      </ShowIf>
                      <ShowIf condition={membershipPlaceholder.applyFreeTrial}>Start Free Trial</ShowIf>
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          );
        }}
      </ElementsConsumer>

      <Popover.Portal>
        <Popover.Content className={styles.membership_payment_method_desktop__pay_with_popover}>
          {paymentMethod.paymentMethods.map((method) => {
            return (
              <div key={method.id} className={styles.membership_payment_method_desktop__pay_with_popover_cards}>
                <div
                  className={
                    selectedPaymentMethod?.id === method.id
                      ? styles.membership_payment_method_desktop__pay_with_popover_card_selected
                      : styles.membership_payment_method_desktop__pay_with_popover_card
                  }
                  onClick={() => {
                    setSelectedPaymentMethod(method);
                    setIsPopoverOpen(false);
                  }}
                >
                  <CardIcon brand={method.brand as CardBrand} className={styles.membership_payment_method_desktop__card_brand} />
                  <div className={styles.membership_payment_method_desktop__card_digits}>**** {method.lastDigits}</div>
                  <ShowIf condition={selectedPaymentMethod?.id === method.id}>
                    <CheckIcon className={styles.membership_payment_method_desktop__card_icon} />
                  </ShowIf>
                </div>
              </div>
            );
          })}

          <div className={styles.membership_payment_method_desktop__pay_with_popover_caption}>Add Payment Method</div>
          <div
            className={styles.membership_payment_method_desktop__pay_with_popover_credit_or_debit_card}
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
