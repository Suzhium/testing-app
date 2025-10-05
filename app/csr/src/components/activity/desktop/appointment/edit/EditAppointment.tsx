import { Suspense, lazy } from "react";

import ShowIf from "@/components/show-if";

const EditPersonalInformation = lazy(() => import("./component/EditPersonalInformation"));
const EditTreatmentJourney = lazy(() => import("./component/EditTreatmentJourney"));
const EditAdditionalInformation = lazy(() => import("./component/EditAdditionalInformation"));
const Confirm = lazy(() => import("./component/Confirm"));

export default function EditAppointment({
  handleSubmit,
  step,
  setStep,
}: { handleSubmit: () => void; step: string; setStep: (step: string) => void }) {
  return (
    <div>
      <ShowIf condition={step === "EDIT_PERSONAL_INFORMATION"}>
        <Suspense>
          <EditPersonalInformation onChangeStep={() => setStep("EDIT_TREATMENT_JOURNEY")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "EDIT_TREATMENT_JOURNEY"}>
        <Suspense>
          <EditTreatmentJourney onChangeStep={() => setStep("EDIT_ADDITIONAL_INFORMATION")} onPrevStep={() => setStep("EDIT_PERSONAL_INFORMATION")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "EDIT_ADDITIONAL_INFORMATION"}>
        <Suspense>
          <EditAdditionalInformation onChangeStep={() => setStep("CONFIRM")} onPrevStep={() => setStep("EDIT_TREATMENT_JOURNEY")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "CONFIRM"}>
        <Suspense>
          <Confirm handleSubmit={handleSubmit} onPrevStep={() => setStep("EDIT_ADDITIONAL_INFORMATION")} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
