import { appointmentApiFetch } from "@/lib/api-fetch";
import { useMutation } from "@tanstack/react-query";

export const useEditAppointment = () => {
  return useMutation({
    mutationFn: async (payload: {
      appointment_id: string;
      additional_information: string;
      focus_area: string;
      relationship_status: string;
      treatment_date_plan: string;
      current_location: string;
      past_locations: string;
      dob: string;
      gender: string;
    }) => {
      return await appointmentApiFetch("v1/appointment/book", {
        method: "PATCH",
        body: payload,
      });
    },
    mutationKey: ["edit-appointment"],
  });
};
