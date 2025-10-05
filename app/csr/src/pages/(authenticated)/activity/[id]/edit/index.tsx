import { useAtom } from "jotai";
import momentTimezone from "moment-timezone";
import { Suspense, lazy, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { appointmentFormAtom } from "@/atoms/appointment";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { delay } from "@/lib/utils";
import { usePaymentGetCartByIdQuery } from "@/query";
import { useEditAppointment } from "@/query/appointment/edit-appointment";
import { useGetAppointmentDetail } from "@/query/appointment/get-appointment-detail";

const EditAppointmentDesktop = lazy(() => import("@/components/activity/desktop/appointment/edit/EditAppointment"));
const EditAppointmentMobile = lazy(() => import("@/components/activity/mobile/appointment/edit/EditAppointment"));

export function Component() {
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const { id } = useParams();

  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [step, setStep] = useState("EDIT_PERSONAL_INFORMATION");

  // Query
  const editAppointment = useEditAppointment();
  const getAppointmentDetail = useGetAppointmentDetail();
  const getCartQuery = usePaymentGetCartByIdQuery();

  const handleSubmit = async () => {
    await editAppointment.mutateAsync({
      additional_information: appointmentForm.additional_information,
      appointment_id: appointmentForm.appointment_id,
      focus_area: appointmentForm.focus_area,
      relationship_status: appointmentForm.relationship_status,
      treatment_date_plan: appointmentForm.treatment_date_plan,
      current_location: appointmentForm.current_location,
      past_locations: appointmentForm.past_locations,
      dob: appointmentForm.dob,
      gender: appointmentForm.gender,
    });

    toast.success("Appointment Updated");

    await delay(3000);
    navigate(`/activity/${id}`);
  };

  const fetchAppointment = async (appointment_id: string) => {
    const { data } = await getAppointmentDetail.mutateAsync({ appointment_id });
    setAppointmentForm({
      ...appointmentForm,
      additional_information: data.information,
      dob: data.date_of_birth,
      email: data.email,
      end_date_time: data.end_date_time,
      focus_area: data.focus_area,
      gender: data.gender,
      name: data.name,
      start_date_time: data.start_date_time,
      timezone: momentTimezone.tz.guess(),
      selected_date: "",
      appointment_id: data.id,
      relationship_status: data.relationship_status,
      current_location: data.current_location,
      past_locations: data.past_locations,
      treatment_date_plan: data.treatment_date_plan,
    });
  };

  const init = async () => {
    const res = await getCartQuery.mutateAsync(id ?? "");

    const appointmentData = res.data.custom_detail?.data;
    const appointmentId = typeof appointmentData === "object" ? appointmentData?.id : appointmentData;
    await fetchAppointment(appointmentId || "");
  };

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <EditAppointmentDesktop handleSubmit={handleSubmit} step={step} setStep={setStep} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <EditAppointmentMobile handleSubmit={handleSubmit} step={step} setStep={setStep} />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
