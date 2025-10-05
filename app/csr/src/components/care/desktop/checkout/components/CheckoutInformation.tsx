import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import { Calendar, Clock5 } from "lucide-react";
import momentTimezone from "moment-timezone";

import Logo from "@/assets/care/zora-round.svg";
import type { CheckoutProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import styles from "./CheckoutInformation.module.scss";

export default function CheckoutInformation(props: CheckoutProps) {
  const { appointmentForm, shop, handleBack } = props;

  return (
    <div className={styles.checkoutInformation}>
      <div className={styles.checkoutInformation__header}>
        <ArrowLeft onClick={handleBack} />
        <span>Video Call Information</span>
      </div>
      <div className={clsx(styles.checkoutInformation__order, styles.order)}>
        <img className={styles.order__logo} src={Logo} alt="zora" />
        <div className={styles.order__detail}>
          <span className={styles.order__title}>Video Call with Care Navigator</span>
          <div className={styles.order__item}>
            <Calendar />
            <span>{momentTimezone(appointmentForm.start_date_time).local().format("ddd, DD MMM YYYY")}</span>
          </div>
          <div className={styles.order__item}>
            <Clock5 />
            <span>
              {momentTimezone(appointmentForm.start_date_time).local().format("h:mm")} -{" "}
              {momentTimezone(appointmentForm.end_date_time).local().format("h:mma")}
            </span>
          </div>
        </div>
        <span className={styles.order__price}>
          <ShowIf condition={appointmentForm.final_price === 0}>FREE</ShowIf>
          <ShowIf condition={appointmentForm.final_price > 0}>
            {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
            {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
          </ShowIf>
        </span>
      </div>
      <div className={clsx(styles.checkoutInformation__information, styles.information)}>
        <span className={styles.information__title}>Personal and Health Information</span>
        <div className={styles.information__focus}>
          <span className={styles.information__focusArea}>Focus Area</span>
          <span className={styles.information__focusChoice}>{appointmentForm.focus_area}</span>
        </div>
        <div className={clsx(styles.information__query, styles.query)}>
          <span className={styles.query__title}>Additional Information</span>
          <span className={styles.query__content}>{appointmentForm.additional_information}</span>
        </div>
      </div>
    </div>
  );
}
