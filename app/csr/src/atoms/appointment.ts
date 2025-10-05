import { atomWithStorage } from "jotai/utils";
import momentTimezone from "moment-timezone";

import { atomStorage } from "@/lib/jotai";
import type { IAppointmentForm, IAppointmentSlots } from "@/models/appointment";

export const slotsAtom = atomWithStorage<IAppointmentSlots>("slots", {}, atomStorage<IAppointmentSlots>("local_storage"));

export const datesAtom = atomWithStorage<string[]>("dates", [], atomStorage<string[]>("local_storage"));

export const DEFAULT_APPOINTMENT_FORM: IAppointmentForm = {
  additional_information: "",
  dob: "",
  email: "",
  end_date_time: "",
  focus_area: "",
  gender: "",
  name: "",
  price: 0,
  start_date_time: "",
  timezone: momentTimezone.tz.guess(),
  selected_date: "",
  appointment_id: "",
  final_price: 0,
  discount: 0,
  discount_code: "",
  discount_valid: false,
  discount_type: "",
  client_secret: null,
  payment_method_id: null,
  order_id: null,
  relationship_status: "",
  treatment_date_plan: "",
  current_location: "",
  past_locations: "",
  isPopoverOpen: false,
  isInitialized: false,
  country_code: "65",
  phone_number: "",
  typed_location: "",
  step: 1,
};

export const appointmentFormAtom = atomWithStorage<IAppointmentForm>(
  "appointmentForm",
  DEFAULT_APPOINTMENT_FORM,
  atomStorage<IAppointmentForm>("local_storage"),
);
