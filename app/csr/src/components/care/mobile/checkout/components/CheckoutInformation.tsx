import clsx from "clsx";
import { Calendar, Clock5 } from "lucide-react";
import momentTimezone from "moment-timezone";
import { Suspense, lazy } from "react";

import Logo from "@/assets/care/zora-round.svg";
import type { CheckoutProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import styles from "./CheckoutInformation.module.scss";

const PersonalDetail = lazy(() => import("./PersonalDetail"));

export default function CheckoutInformation(props: CheckoutProps) {
  const { validateCoupon, handleBookAppointment, isLoading, appointmentForm, setAppointmentForm, shop } = props;

  return (
    <div className={styles.checkoutInformation}>
      <div className={styles.checkoutInformation__videoCall}>
        <span className={styles.checkoutInformation__title}>Video Call Information</span>
        <div className={clsx(styles.checkoutInformation__detail, styles.detail)}>
          <img className={styles.detail__logo} src={Logo} alt="zora" />
          <div className={styles.detail__information}>
            <span className={styles.detail__videoCall}>Video Call with Care Navigator</span>
            <div className={styles.detail__item}>
              <Calendar />
              <span>{momentTimezone(appointmentForm.start_date_time).local().format("ddd, DD MMM YYYY")}</span>
            </div>
            <div className={styles.detail__item}>
              <Clock5 />
              <span>
                {momentTimezone(appointmentForm.start_date_time).local().format("h:mm")} -{" "}
                {momentTimezone(appointmentForm.end_date_time).local().format("h:mma")}
              </span>
            </div>
          </div>
          <div className={styles.detail__calculation}>
            <ShowIf condition={appointmentForm.final_price === 0}>
              <span className={styles.detail__finalPrice}>FREE</span>
            </ShowIf>
            <ShowIf condition={appointmentForm.final_price > 0}>
              <span className={styles.detail__finalPrice}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
            <ShowIf condition={appointmentForm.price !== appointmentForm.final_price}>
              <span className={styles.detail__originalPrice}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
          </div>
        </div>
      </div>
      <Suspense>
        <PersonalDetail {...props} />
      </Suspense>
      <div className={clsx(styles.checkoutInformation, styles.information)}>
        <span className={styles.information__title}>Personal and Health Information</span>
        <div className={styles.information__group}>
          <span className={styles.information__header}>Focus Area</span>
          <span className={styles.information__description}>
            {(appointmentForm.focus_area_other ?? appointmentForm.focus_area).replaceAll("Others", "").trim()}
          </span>
        </div>
        <div className={styles.information__group}>
          <span className={styles.information__header}>Additional Information</span>
          <span className={styles.information__description}>{appointmentForm.additional_information}</span>
        </div>
      </div>
      <ShowIf condition={appointmentForm.discount_type !== "membership"}>
        <div className={clsx(styles.checkoutInformation__promo, styles.promo)}>
          <span className={styles.promo__title}>Have a promo code?</span>
          <div className={styles.promo__form}>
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
            <button type="button" className={styles.promo__smallButton} onClick={validateCoupon}>
              Apply
            </button>
          </div>
          <ShowIf condition={appointmentForm.discount_valid && !!appointmentForm.discount_code}>
            <div className={styles.promo__caption}>{appointmentForm.discount_code} is applied</div>
          </ShowIf>
        </div>
      </ShowIf>

      <div className={clsx(styles.checkoutInformation__pricing, styles.pricing)}>
        <span className={styles.pricing__title}>Price Details</span>
        <div className={styles.pricing__calculation}>
          <div className={styles.pricing__cost}>
            <span>Video Call with Care Navigator</span>
            <span>
              {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
              {formatMoney((appointmentForm.price || 0) / 100, shop.shopPolicy)}
            </span>
          </div>
          <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type === "coupon" && appointmentForm.discount_valid}>
            <div className={styles.pricing__discount}>
              <span>Voucher '{appointmentForm.discount_code}'</span>
              <span>
                -{convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </div>
          </ShowIf>
          <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type === "membership"}>
            <div className={styles.pricing__discount}>
              <span> {appointmentForm.discount_code}</span>
              <span>
                -{convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </div>
          </ShowIf>
        </div>
        <div className={styles.pricing__final}>
          <span className={styles.pricing__total}>Total</span>
          <ShowIf condition={appointmentForm.final_price === 0}>
            <span className={styles.pricing__price}>FREE</span>
          </ShowIf>
          <ShowIf condition={appointmentForm.final_price > 0}>
            <span className={styles.pricing__price}>
              {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
              {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
            </span>
          </ShowIf>
        </div>
      </div>
      <div className={clsx(styles.checkoutInformation__footer, styles.footer)}>
        <div className={styles.footer__final}>
          <span className={styles.footer__total}>Total</span>
          <div className={styles.footer__calculation}>
            <ShowIf condition={appointmentForm.final_price === 0}>
              <span className={styles.footer__price}>FREE</span>
            </ShowIf>
            <ShowIf condition={appointmentForm.final_price > 0}>
              <span className={styles.footer__price}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
            <ShowIf condition={appointmentForm.discount > 0}>
              <span className={styles.footer__discount}>
                Saved {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
          </div>
        </div>
        <button
          type="button"
          onClick={handleBookAppointment}
          className={styles.footer__button}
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
    </div>
  );
}
