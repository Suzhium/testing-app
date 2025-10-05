import { appointmentApiFetch } from "@/lib/api-fetch";
import type { IAppointmentForm } from "@/models/appointment";
import { useMutation } from "@tanstack/react-query";

export const useProcessPayment = () => {
  return useMutation({
    mutationFn: async (payload: IAppointmentForm) => {
      return await appointmentApiFetch("v2/appointment/book/process-payment", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["process-payment"],
  });
};
