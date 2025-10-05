import clsx from "clsx";

import type { CheckoutProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import { Suspense, lazy } from "react";
import styles from "./PriceDetails.module.scss";

const PersonalDetail = lazy(() => import("./PersonalDetail"));

export default function PriceDetails(props: CheckoutProps) {
  const { handleBookAppointment, isLoading, validateCoupon, shop, appointmentForm, setAppointmentForm } = props;

  return (
    <div className={styles.priceDetails}>
      <Suspense>
        <PersonalDetail {...props} />
      </Suspense>

      <ShowIf condition={appointmentForm.discount_type !== "membership"}>
        <div className={clsx(styles.priceDetails__promo, styles.promo)}>
          <span className={styles.promo__title}>Have a promo code?</span>
          <div className={styles.promo__field}>
            <input
              className={styles.promo__input}
              value={appointmentForm.discount_code}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  discount_code: e.target.value.toUpperCase(),
                  discount_valid: false,
                  final_price: appointmentForm.price,
                  discount: 0,
                })
              }
            />
            <button type="button" className={styles.promo__button} onClick={validateCoupon}>
              Apply Code
            </button>
          </div>
          <ShowIf condition={appointmentForm.discount_valid && !!appointmentForm.discount_code}>
            <div className={styles.promo__caption}>{appointmentForm.discount_code} is applied</div>
          </ShowIf>
        </div>
      </ShowIf>
      <span className={styles.priceDetails__title}>Price Details</span>
      <div className={clsx(styles.priceDetails__calculation, styles.calculation)}>
        <div className={styles.calculation__details}>
          <div className={styles.calculation__numbers}>
            <div className={styles.calculation__cost}>
              <span>Video Call with Care Navigator</span>
              <span>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.price || 0) / 100, shop.shopPolicy)}
              </span>
            </div>
            <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type === "coupon" && appointmentForm.discount_valid}>
              <div className={styles.calculation__discount}>
                <span>Voucher '{appointmentForm.discount_code}'</span>
                <span>
                  - {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                  {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
                </span>
              </div>
            </ShowIf>
            <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type === "membership"}>
              <div className={styles.calculation__discount}>
                <span> {appointmentForm.discount_code}</span>
                <span>
                  -{convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                  {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
                </span>
              </div>
            </ShowIf>
          </div>
        </div>
        <div className={styles.calculation__total}>
          <span>Total</span>
          <div className={styles.calculation__final}>
            <ShowIf condition={appointmentForm.final_price === 0}>
              <span className={styles.calculation__finalPrice}>FREE</span>
            </ShowIf>
            <ShowIf condition={appointmentForm.final_price > 0}>
              <span className={styles.calculation__finalPrice}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
            <ShowIf condition={appointmentForm.discount > 0}>
              <span className={styles.calculation__finalDiscount}>
                Saved {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
          </div>
        </div>
      </div>
      <button
        onClick={handleBookAppointment}
        type="button"
        className={styles.priceDetails__button}
        disabled={
          !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(appointmentForm.email ?? "") ||
          !appointmentForm.name ||
          !appointmentForm.phone_number ||
          isLoading
        }
      >
        Confirm and Book
      </button>
    </div>
  );
}
