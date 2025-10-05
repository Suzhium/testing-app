import { env } from "@env";
import clsx from "clsx";
import { ArrowLeft, X } from "lucide-react";
import moment from "moment";
import momentTimezone from "moment-timezone";
import { Suspense, lazy } from "react";

import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ScheduleProps } from "../../interface";
import Timer from "../Timer";
import styles from "./Schedule.module.scss";

const DateTime = lazy(() => import("./components/DateTime"));
const TreatmentPlan = lazy(() => import("./components/TreatmentPlan"));
const TreatmentJourney = lazy(() => import("./components/TreatmentJourney"));
const Focus = lazy(() => import("./components/Focus"));
const GenderDoB = lazy(() => import("./components/GenderDoB"));

export default function ScheduleMobile(props: ScheduleProps) {
  const { step, handleNextPage, handlePrevPage, isLoading, appointmentForm, isButtonDisabled, shop } = props;

  return (
    <div className={styles.schedule}>
      <div className={clsx(styles.schedule__header, styles.header)}>
        <ShowIf condition={step > 1}>
          <ArrowLeft onClick={handlePrevPage} className={styles.header__back} />
        </ShowIf>
        <span className={styles.header__title}>Schedule Video Call</span>
        <X
          onClick={() => {
            window.location.replace(`${env.VITE_SSR_URL}/navigate`);
          }}
          className={styles.header__close}
        />
      </div>
      <div className={styles.schedule__content}>
        <ShowIf condition={[2, 3, 4, 5].includes(step)}>
          <div className={styles.schedule__timer}>
            <Timer />
          </div>
        </ShowIf>

        <ShowIf condition={step === 1}>
          <Suspense>
            <DateTime {...props} />
          </Suspense>
        </ShowIf>
        <ShowIf condition={step === 2}>
          <Suspense>
            <GenderDoB {...props} />
          </Suspense>
        </ShowIf>
        <ShowIf condition={step === 3}>
          <Suspense>
            <TreatmentPlan {...props} />
          </Suspense>
        </ShowIf>
        <ShowIf condition={step === 4}>
          <Suspense>
            <TreatmentJourney {...props} />
          </Suspense>
        </ShowIf>
        <ShowIf condition={step === 5}>
          <Suspense>
            <Focus {...props} />
          </Suspense>
        </ShowIf>
      </div>
      <div className={clsx(styles.schedule__footer, styles.footer)}>
        <div className={styles.footer__information}>
          <div className={styles.footer__timing}>
            <span>30min Video Call</span>
            <ShowIf condition={moment(appointmentForm.start_date_time).isValid()}>
              <span>
                {momentTimezone(appointmentForm.start_date_time).local().format("DD MMM")},{" "}
                {momentTimezone(appointmentForm.start_date_time).local().format("h:mm")} -{" "}
                {momentTimezone(appointmentForm.start_date_time).local().add(30, "minutes").format("h:mma")}
              </span>
            </ShowIf>
          </div>
          <div className={styles.footer__pricing}>
            <ShowIf condition={appointmentForm.final_price === 0}>
              <span className={styles.footer__finalPrice}>FREE</span>
            </ShowIf>
            <ShowIf condition={appointmentForm.final_price > 0}>
              <span className={styles.footer__finalPrice}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.final_price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
            <ShowIf condition={appointmentForm.final_price !== appointmentForm.price && appointmentForm.price > 0}>
              <span className={styles.footer__originalPrice}>
                {convertISOCurrencyToSymbol(shop.shopPolicy?.currency ?? "sgd")}
                {formatMoney((appointmentForm.price || 0) / 100, shop.shopPolicy)}
              </span>
            </ShowIf>
          </div>
        </div>
        <button type="button" onClick={handleNextPage} className={styles.footer__button} disabled={isButtonDisabled() || isLoading}>
          {step === 5 ? "Checkout" : "Next"}
        </button>
      </div>
    </div>
  );
}
