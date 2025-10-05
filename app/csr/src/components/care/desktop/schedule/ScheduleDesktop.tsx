import { ArrowLeft } from "lucide-react";
import { Suspense, lazy } from "react";

import ShowIf from "@/components/show-if";

import type { ScheduleProps } from "../../interface";
import Timer from "../Timer";
import styles from "./Schedule.module.scss";
import PriceDetails from "./components/PriceDetails";

const DateTime = lazy(() => import("./components/DateTime"));
const TreatmentPlan = lazy(() => import("./components/TreatmentPlan"));
const TreatmentJourney = lazy(() => import("./components/TreatmentJourney"));
const Focus = lazy(() => import("./components/Focus"));
const GenderDoB = lazy(() => import("./components/GenderDoB"));

export default function ScheduleDesktop(props: ScheduleProps) {
  const { step, handlePrevPage } = props;

  return (
    <div className={styles.schedule}>
      <div className={styles.schedule__content}>
        <ShowIf condition={step > 1}>
          <ArrowLeft onClick={handlePrevPage} className={styles.schedule__back} />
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

        <div className={styles.sidebar_container}>
          <ShowIf condition={[2, 3, 4, 5].includes(step)}>
            <div className={styles.schedule__timer}>
              <Timer />
            </div>
          </ShowIf>

          <PriceDetails {...props} />
        </div>
      </div>
    </div>
  );
}
