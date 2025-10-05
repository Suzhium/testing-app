import type { IAppointmentDetailsSchema } from "./payment";

export interface IGetAppointmentQueries {
  start_time: string;
  end_time: string;
}

export interface IAppointmentSlots {
  [date: string]: { time: string }[];
}

export interface IGetAppointmentResponse {
  data: {
    slots: IAppointmentSlots;
  };
}

export interface ICreateAppointmentResponse {
  data: {
    id: string;
    status: string;
    focus_area: string;
    information: string;
    start_date: string;
    end_date: string;
    timezone: string;
    expired_at: string;
  };
  message: string;
  code: number;
}

export interface IAppointmentDetailResponse {
  data: IAppointmentDetailsSchema;
}

export interface IAppointmentForm {
  additional_information: string;
  dob: string;
  email: string | null;
  end_date_time: string;
  focus_area: string;
  focus_area_other?: string;
  gender: string;
  name: string | null;
  price: number;
  final_price: number;
  discount: number;
  discount_code: string;
  discount_valid: boolean;
  discount_type: string;
  start_date_time: string;
  timezone: string;
  selected_date: string;
  appointment_id: string;
  client_secret: string | null;
  payment_method_id: string | null;
  order_id: string | null;
  relationship_status: string;
  treatment_date_plan: string;
  current_location: string;
  current_location_other?: string;
  past_locations: string;
  typed_location?: string;
  isPopoverOpen: boolean;
  isInitialized: boolean;
  country_code?: string;
  phone_number?: string;
  step: number;
}
