import { Suspense, lazy, useState } from "react";

import ShowIf from "@/components/show-if";

const Reschedule = lazy(() => import("./components/Reschedule"));
const Confirm = lazy(() => import("./components/Confirm"));

export default function RescheduleAppointment({
  handleSubmit,
}: {
  handleSubmit: () => void;
}) {
  const [step, setStep] = useState("RESCHEDULE");
  return (
    <div>
      <ShowIf condition={step === "RESCHEDULE"}>
        <Suspense>
          <Reschedule onChangeStep={() => setStep("CONFIRM")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "CONFIRM"}>
        <Suspense>
          <Confirm handleSubmit={handleSubmit} onChangeStep={() => setStep("RESCHEDULE")} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
