import { appointmentApiFetch } from "@/lib/api-fetch";
import type { IGetAppointmentQueries, IGetAppointmentResponse } from "@/models/appointment";
import { useMutation } from "@tanstack/react-query";

export const useGetSchedule = () => {
  return useMutation({
    mutationFn: async (payload: IGetAppointmentQueries) => {
      return await appointmentApiFetch<IGetAppointmentResponse>(
        `v2/appointment/schedule?start_time=${payload.start_time}&end_time=${payload.end_time}`,
        {
          method: "GET",
        },
      );
    },
    mutationKey: ["get-schedule"],
  });
};
