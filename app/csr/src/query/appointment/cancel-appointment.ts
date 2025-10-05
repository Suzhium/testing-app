import { appointmentApiFetch } from "@/lib/api-fetch";
import { useMutation } from "@tanstack/react-query";

export const useCancelAppointment = () => {
  return useMutation({
    mutationFn: async (payload: { appointment_id: string }) => {
      return await appointmentApiFetch("v1/appointment/book/cancel", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["cancel-appointment"],
  });
};
