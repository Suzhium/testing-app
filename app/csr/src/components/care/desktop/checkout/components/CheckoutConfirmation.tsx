import clsx from "clsx";
import { useAtom } from "jotai";
import { Calendar, Clock5, X } from "lucide-react";
import moment from "moment";

import GoogleMeets from "@/assets/care/google-meets.svg";
import { DEFAULT_APPOINTMENT_FORM } from "@/atoms/appointment";
import type { CheckoutConfirmationProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { MembershipName } from "@/types";

import { tokenAtom } from "@/atoms";
import { PATH_HOME } from "@/constants";

import styles from "./CheckoutConfirmation.module.scss";

export default function CheckoutConfirmation(props: CheckoutConfirmationProps) {
  const { shop, appointmentForm, navigate, setAppointmentForm, membership } = props;

  const [token] = useAtom(tokenAtom);

  return (
    <div className={styles.checkoutConfirmation}>
      <ShowIf condition={token.role === "guest"}>
        <div className={clsx(styles.checkoutConfirmation__guest, styles.guest)}>
          <span className={styles.guest__title}>Manage your appointment by creating an account</span>
          <button className={styles.guest__button} type="button" onClick={() => navigate("/register?redirectTo=/activity")}>
            Create Account
          </button>
          <X className={styles.guest__close} onClick={() => navigate(PATH_HOME)} />
        </div>
      </ShowIf>
      <div className={styles.checkoutConfirmation__header}>
        <span className={styles.checkoutConfirmation__title}>Appointment Confirmed!</span>
        <span className={styles.checkoutConfirmation__description}>
          We have sent your appointment confirmation details to
          {` ${appointmentForm.email}`}.
        </span>
        <ShowIf condition={token.role !== "guest"}>
          <X
            className={styles.checkoutConfirmation__close}
            onClick={() => {
              setAppointmentForm(DEFAULT_APPOINTMENT_FORM);
              navigate(PATH_HOME, { replace: true, flushSync: true });
            }}
          />
        </ShowIf>
      </div>
      <div className={styles.checkoutConfirmation__content}>
        <div className={clsx(styles.checkoutConfirmation__details, styles.details)}>
          <div className={clsx(styles.details__confirmation, styles.confirmation)}>
            <span className={styles.confirmation__title}>Confirmation Details</span>
            <span className={styles.confirmation__detail}>Confirmation ID: {appointmentForm.appointment_id}</span>
            <span className={styles.confirmation__detail}>Confirmation Date: {moment().format("D MMM YYYY")} </span>
          </div>
          <div className={clsx(styles.details__appointment, styles.appointment)}>
            <span className={styles.appointment__title}>Appointment Details</span>
            <div className={clsx(styles.appointment__content, styles.appointmentContent)}>
              <div className={styles.appointmentContent__group}>
                <span className={styles.appointmentContent__title}>Date and Time</span>
                <div className={styles.appointmentContent__description}>
                  <Calendar />
                  <span>{moment(appointmentForm.start_date_time).format("D MMM YYYY")}</span>
                </div>
                <div className={styles.appointmentContent__description}>
                  <Clock5 />
                  <span>
                    {moment(appointmentForm.start_date_time).format("h:mm")} -{" "}
                    {moment(appointmentForm.start_date_time).add(30, "minutes").format("h:mma")}
                  </span>
                </div>
                <div className={styles.appointmentContent__description}>
                  <img src={GoogleMeets} alt="google meets" />
                  <span>Google Meet</span>
                </div>
              </div>
              <div className={styles.appointmentContent__group}>
                <span className={styles.appointmentContent__title}>Instructions to Join the Call</span>
                <span className={styles.appointmentContent__text}>
                  To join the call, go to your booked appointments and click 'Join Call' at the scheduled time.
                </span>
              </div>
              <div className={styles.appointmentContent__group}>
                <span className={styles.appointmentContent__title}>Focus Area</span>
                <span className={styles.appointmentContent__text}>
                  {(appointmentForm.focus_area_other ?? appointmentForm.focus_area).replaceAll("Others", "").trim()}
                </span>
              </div>
              <div className={styles.appointmentContent__group}>
                <span className={styles.appointmentContent__title}>Additional Information</span>
                <span className={styles.appointmentContent__text}>{appointmentForm.additional_information}</span>
              </div>
            </div>
          </div>
        </div>
        <div className={clsx(styles.checkoutConfirmation__right, styles.right)}>
          <div className={clsx(styles.right__priceDetails, styles.priceDetails)}>
            <span className={styles.priceDetails__title}>Price Details</span>
            <div className={styles.priceDetails__calculation}>
              <div className={styles.priceDetails__cost}>
                <span>Video Call with Care Navigator</span>
                <span>
                  {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                  {formatMoney((appointmentForm.price || 0) / 100, shop.shopPolicy)}
                </span>
              </div>
              <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type !== "coupon"}>
                <div className={styles.priceDetails__discount}>
                  <span>{membership.membershipName === MembershipName.FULL ? "All Access" : "Corporate Access"} Discount</span>
                  <span>
                    - {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                    {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
                  </span>
                </div>
              </ShowIf>
              <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type === "coupon" && appointmentForm.discount_valid}>
                <div className={styles.priceDetails__discount}>
                  <span>Voucher '{appointmentForm.discount_code}'</span>
                  <span>
                    - {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                    {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
                  </span>
                </div>
              </ShowIf>
            </div>
            <div className={styles.priceDetails__final}>
              <span className={styles.priceDetails__total}>Total</span>
              <div className={styles.priceDetails__price}>
                <ShowIf condition={appointmentForm.final_price === 0}>
                  <span className={styles.priceDetails__total}>FREE</span>
                </ShowIf>
                <ShowIf condition={appointmentForm.final_price > 0}>
                  <span className={styles.priceDetails__total}>
                    {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                    {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
                  </span>
                </ShowIf>
                <ShowIf condition={appointmentForm.discount > 0}>
                  <span className={styles.priceDetails__discount}>
                    Saved {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                    {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
                  </span>
                </ShowIf>
              </div>
            </div>
          </div>
          <div className={clsx(styles.checkoutConfirmation__booking, styles.booking)}>
            <span className={styles.booking__title}>Booking Policies</span>
            <div className={styles.booking__group}>
              <span className={styles.booking__header}>Rescheduling</span>
              <span className={styles.booking__description}>Appointments can be rescheduled up to 48 hours before the scheduled time.</span>
            </div>
            <div className={styles.booking__group}>
              <span className={styles.booking__header}>No Refunds on Cancellations</span>
              <span className={styles.booking__description}>Please note that appointment cancellations are non-refundable.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
