import { appointmentApiFetch } from "@/lib/api-fetch";
import type { IAppointmentDetailResponse } from "@/models/appointment";
import { useMutation } from "@tanstack/react-query";

export const useGetAppointmentDetail = () => {
  return useMutation({
    mutationFn: async (payload: { appointment_id: string }) => {
      return await appointmentApiFetch<IAppointmentDetailResponse>(`v1/appointment/book/${payload.appointment_id}`, {
        method: "GET",
      });
    },
    mutationKey: ["appointment-detail"],
  });
};
