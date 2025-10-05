import clsx from "clsx";
import { useAtom } from "jotai";
import { Calendar, Clock5, X } from "lucide-react";
import moment from "moment";

import gmeets from "@/assets/care/google-meets.svg";
import { tokenAtom } from "@/atoms";
import { DEFAULT_APPOINTMENT_FORM } from "@/atoms/appointment";
import type { CheckoutConfirmationProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";
import { PATH_HOME } from "@/constants";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { MembershipName } from "@/types";

import styles from "./CheckoutConfirmation.module.scss";

export default function CheckoutConfirmation(props: CheckoutConfirmationProps) {
  const { shop, appointmentForm, membership, setAppointmentForm, navigate } = props;
  const [token] = useAtom(tokenAtom);

  return (
    <div className={styles.checkoutConfirmation}>
      <X
        className={styles.checkoutConfirmation__close}
        onClick={() => {
          setAppointmentForm(DEFAULT_APPOINTMENT_FORM);
          navigate(PATH_HOME, { replace: true, flushSync: true });
        }}
      />
      <ShowIf condition={token.role === "guest"}>
        <div className={clsx(styles.checkoutConfirmation__guest, styles.guest)}>
          <span className={styles.guest__title}>Manage your appointment by creating an account</span>
          <button className={styles.guest__button} type="button" onClick={() => navigate("/register?redirectTo=/activity")}>
            Create Account
          </button>
        </div>
      </ShowIf>
      <div className={clsx(styles.checkoutConfirmation__header, styles.header)}>
        <span className={styles.header__title}>Appointment Confirmed!</span>
        <span className={styles.header__description}>
          We have sent your appointment confirmation details to
          {` ${appointmentForm.email}`}.
        </span>
      </div>
      <div className={clsx(styles.checkoutConfirmation__appointmentDetails, styles.appointmentDetails)}>
        <span className={styles.appointmentDetails__title}>Appointment Details</span>
        <span className={styles.appointmentDetails__detail}>Confirmation ID: {appointmentForm.appointment_id}</span>
        <span className={styles.appointmentDetails__detail}>Confirmation Date: {moment().format("D MMM YYYY")}</span>
        <div className={styles.appointmentDetails__group}>
          <span className={styles.appointmentDetails__header}>Date and Time</span>
          <div className={styles.appointmentDetails__descriptions}>
            <div className={styles.appointmentDetails__description}>
              <Calendar />
              <span>{moment(appointmentForm.start_date_time).format("D MMM YYYY")}</span>
            </div>
            <div className={styles.appointmentDetails__description}>
              <Clock5 />
              <span>
                {moment(appointmentForm.start_date_time).format("h:mm")} -{" "}
                {moment(appointmentForm.start_date_time).add(30, "minutes").format("h:mma")}
              </span>
            </div>
            <div className={styles.appointmentDetails__description}>
              <img src={gmeets} alt="gmeets" />
              <span>Google Meet</span>
            </div>
          </div>
        </div>
        <div className={styles.appointmentDetails__group}>
          <span className={styles.appointmentDetails__header}>Instructions to Join the Call</span>
          <span className={styles.appointmentDetails__text}>
            To join the call, go to your booked appointments and click 'Join Call' at the scheduled time.
          </span>
        </div>
        <div className={styles.appointmentDetails__group}>
          <span className={styles.appointmentDetails__header}>Focus Area</span>
          <span className={styles.appointmentDetails__text}>{appointmentForm.focus_area}</span>
        </div>
        <div className={styles.appointmentDetails__group}>
          <span className={styles.appointmentDetails__header}>Additional Information</span>
          <span className={styles.appointmentDetails__text}>{appointmentForm.additional_information}</span>
        </div>
      </div>
      <div className={clsx(styles.checkoutConfirmation__priceDetails, styles.priceDetails)}>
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
                -{convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </div>
          </ShowIf>
          <ShowIf condition={appointmentForm.discount > 0 && appointmentForm.discount_type === "coupon" && appointmentForm.discount_valid}>
            <div className={styles.priceDetails__discount}>
              <span>Voucher '{appointmentForm.discount_code}'</span>
              <span>
                -{convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </div>
          </ShowIf>
        </div>
        <div className={styles.priceDetails__final}>
          <span className={styles.priceDetails__total}>Total</span>
          <div className={styles.priceDetails__pricing}>
            <ShowIf condition={appointmentForm.final_price === 0}>
              <span className={styles.priceDetails__price}>FREE</span>
            </ShowIf>
            <ShowIf condition={appointmentForm.final_price > 0}>
              <span className={styles.priceDetails__price}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
            <ShowIf condition={appointmentForm.discount > 0}>
              <span className={styles.priceDetails__saved}>
                Saved {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
          </div>
        </div>
      </div>
      <div className={clsx(styles.checkoutConfirmation__bookingPolicies, styles.bookingPolicies)}>
        <span className={styles.bookingPolicies__title}>Booking Policies</span>
        <div className={styles.bookingPolicies__group}>
          <span className={styles.bookingPolicies__header}>Rescheduling</span>
          <span className={styles.bookingPolicies__text}>Appointments can be rescheduled up to 48 hours before the scheduled time.</span>
        </div>
        <div className={styles.bookingPolicies__group}>
          <span className={styles.bookingPolicies__header}>No Refunds on Cancellations</span>
          <span className={styles.bookingPolicies__text}>Please note that appointment cancellations are non-refundable.</span>
        </div>
      </div>
    </div>
  );
}
