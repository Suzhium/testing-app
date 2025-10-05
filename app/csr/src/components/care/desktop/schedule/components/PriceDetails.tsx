import clsx from "clsx";
import { Clock5 } from "lucide-react";
import { memo } from "react";

import ZoraLogo from "@/assets/care/zora-round.svg";
import { membershipAtom } from "@/atoms";
import type { ScheduleProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import { MembershipName } from "@/types";
import { useAtom } from "jotai";
import styles from "./PriceDetails.module.scss";

export default memo(function PriceDetails(props: ScheduleProps) {
  const { handleNextPage, step, isLoading, appointmentForm, shop, isButtonDisabled } = props;
  const [membership] = useAtom(membershipAtom);

  return (
    <div className={styles.priceDetails}>
      <div className={styles.priceDetails__overview}>
        <img alt="logo" className={styles.priceDetails__logo} src={ZoraLogo} />
        <div className={styles.priceDetails__description}>
          <span className={styles.priceDetails__name}>Video Call with Care Navigator</span>
          <span className={styles.priceDetails__time}>
            <Clock5 /> <span>30 mins</span>
          </span>
        </div>
      </div>
      <div className={styles.priceDetails__price}>
        <span className={styles.priceDetails__title}>Price Details</span>
        <div className={styles.priceDetails__cost}>
          <span>30min Video Call</span>
          <span>
            {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
            {formatMoney((appointmentForm.price || 0) / 100, shop.shopPolicy)}
          </span>
        </div>
        <ShowIf condition={appointmentForm.discount > 0}>
          <div className={styles.priceDetails__discount}>
            <span>{membership.membershipName === MembershipName.FULL ? "All Access" : "Corporate Access"} Discount</span>
            <span>
              -{convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
              {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
            </span>
          </div>
        </ShowIf>
      </div>
      <div className={clsx(styles.priceDetails__total, styles.total)}>
        <span className={styles.total__title}>Total</span>
        <div className={styles.total__calculation}>
          <ShowIf condition={appointmentForm.final_price === 0}>
            <span className={styles.total__final}>FREE</span>
          </ShowIf>
          <ShowIf condition={appointmentForm.final_price > 0}>
            <span className={styles.total__final}>
              {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
              {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
            </span>
          </ShowIf>
          <ShowIf condition={appointmentForm.discount > 0}>
            <span className={styles.total__discount}>
              Saved {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
              {formatMoney((appointmentForm.discount || 0) / 100, shop.shopPolicy)}
            </span>
          </ShowIf>
        </div>
      </div>
      <div className={styles.priceDetails__buttonContainer}>
        <button disabled={isButtonDisabled() || isLoading} type="button" onClick={handleNextPage} className={styles.priceDetails__button}>
          {step === 5 ? "Checkout" : "Next"}
        </button>
      </div>
    </div>
  );
});
