import { useMutation } from "@tanstack/react-query";

import { appointmentApiFetch } from "@/lib/api-fetch";
import type { IAppointmentForm, ICreateAppointmentResponse } from "@/models/appointment";

export const useCreateAppointment = () => {
  return useMutation({
    mutationFn: async (payload: IAppointmentForm) => {
      return await appointmentApiFetch<ICreateAppointmentResponse>("v2/appointment/book", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["create-appointment"],
  });
};
