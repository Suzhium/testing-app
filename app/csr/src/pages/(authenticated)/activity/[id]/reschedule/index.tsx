import { useAtom } from "jotai";
import moment from "moment";
import { Suspense, lazy, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { appointmentFormAtom, datesAtom, slotsAtom } from "@/atoms/appointment";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { useGetSchedule } from "@/query/appointment/get-schedule";
import { useRescheduleAppointment } from "@/query/appointment/reschedule-appointment";

const RescheduleAppointmentDesktop = lazy(() => import("@/components/activity/desktop/appointment/reschedule/RescheduleAppointment"));
const RescheduleAppointmentMobile = lazy(() => import("@/components/activity/mobile/appointment/reschedule/RescheduleAppointment"));

export function Component() {
  const { id } = useParams();

  // State
  const [, setSlots] = useAtom(slotsAtom);
  const [, setDates] = useAtom(datesAtom);
  const [appointmentForm] = useAtom(appointmentFormAtom);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Query
  const rescheduleAppointment = useRescheduleAppointment();
  const getSchedule = useGetSchedule();

  // Functions
  const fetchSchedule = async () => {
    const { data } = await getSchedule.mutateAsync({
      start_time: moment().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]"),
      end_time: moment().add(20, "days").format("YYYY-MM-DDTHH:mm:ss.SSS[Z]"),
    });

    setSlots(data.slots);
    setDates(Object.keys(data.slots));
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  const handleRescheduleAppointment = async () => {
    await rescheduleAppointment.mutateAsync({
      start_date_time: appointmentForm.start_date_time,
      end_date_time: appointmentForm.end_date_time,
      appointment_id: appointmentForm.appointment_id,
    });
    navigate(`/activity/${id}`);
    toast.success("Appointment Rescheduled");
  };

  return (
    <div>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <RescheduleAppointmentDesktop handleSubmit={handleRescheduleAppointment} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <RescheduleAppointmentMobile handleSubmit={handleRescheduleAppointment} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
