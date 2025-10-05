import { appointmentApiFetch } from "@/lib/api-fetch";
import { useMutation } from "@tanstack/react-query";

export const useRescheduleAppointment = () => {
  return useMutation({
    mutationFn: async (payload: { appointment_id: string; start_date_time: string; end_date_time: string }) => {
      return await appointmentApiFetch("v1/appointment/book/reschedule", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["reschedule-appointment"],
  });
};
