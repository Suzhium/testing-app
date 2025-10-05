import { useAtom } from "jotai";
import { Suspense, lazy } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { appointmentFormAtom } from "@/atoms/appointment";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { useCancelAppointment } from "@/query/appointment/cancel-appointment";

const CancelAppointmentDesktop = lazy(() => import("@/components/activity/desktop/appointment/CancelAppointment"));
const CancelAppointmentMobile = lazy(() => import("@/components/activity/mobile/appointment/CancelAppointment"));
export function Component() {
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const { id } = useParams();

  const cancelAppointment = useCancelAppointment();

  const [appointmentForm] = useAtom(appointmentFormAtom);

  const handleCancel = async () => {
    await cancelAppointment.mutateAsync({
      appointment_id: appointmentForm.appointment_id,
    });
    navigate(`/activity/${id}`);
    toast.success("Appointment Canceled");
  };

  return (
    <div>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <CancelAppointmentDesktop handleCancel={handleCancel} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <CancelAppointmentMobile handleCancel={handleCancel} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
