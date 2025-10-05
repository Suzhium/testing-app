import ShowIf from "@/components/show-if";
import { Suspense, lazy, useState } from "react";

const Reschedule = lazy(() => import("./component/Reschedule"));
const Confirm = lazy(() => import("./component/Confirm"));

export default function RescheduleAppointment({ handleSubmit }: { handleSubmit: () => void }) {
  const [step, setStep] = useState("RESCHEDULE");
  return (
    <div>
      <ShowIf condition={step === "RESCHEDULE"}>
        <Suspense>
          <Reschedule handleNextStep={() => setStep("CONFIRM")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "CONFIRM"}>
        <Suspense>
          <Confirm handleSubmit={handleSubmit} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
