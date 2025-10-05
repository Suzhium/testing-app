import ShowIf from "@/components/show-if";
import { Suspense, lazy } from "react";

const EditPersonalInformation = lazy(() => import("./components/EditPersonalInformation"));
const EditTreatmentJourney = lazy(() => import("./components/EditTreatmentJourney"));
const EditAdditionalInformation = lazy(() => import("./components/EditAdditionalInformation"));
const Confirm = lazy(() => import("./components/Confirm"));

export default function EditAppointment({
  handleSubmit,
  step,
  setStep,
}: { handleSubmit: () => void; step: string; setStep: (step: string) => void }) {
  return (
    <div>
      <ShowIf condition={step === "EDIT_PERSONAL_INFORMATION"}>
        <Suspense>
          <EditPersonalInformation onNextStep={() => setStep("EDIT_TREATMENT_JOURNEY")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "EDIT_TREATMENT_JOURNEY"}>
        <Suspense>
          <EditTreatmentJourney onNextStep={() => setStep("EDIT_ADDITIONAL_INFORMATION")} onPrevStep={() => setStep("EDIT_PERSONAL_INFORMATION")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "EDIT_ADDITIONAL_INFORMATION"}>
        <Suspense>
          <EditAdditionalInformation onNextStep={() => setStep("CONFIRM")} onPrevStep={() => setStep("EDIT_TREATMENT_JOURNEY")} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={step === "CONFIRM"}>
        <Suspense>
          <Confirm handleSubmit={handleSubmit} onPrevStep={() => setStep("EDIT")} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
