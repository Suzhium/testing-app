import type { NavigateFunction } from "react-router-dom";

import type { ICountryCurrencyAtom, IMembershipAtom, IShopAtom, ISubscriptionAtom, ITokenAtom } from "@/atoms";
import type { IAppointmentForm, IAppointmentSlots } from "@/models/appointment";

export interface ScheduleProps {
  step: number;
  handleNextPage: () => void;
  handlePrevPage: () => void;
  isGenderDobFilled: boolean;
  isLoading: boolean;
  isButtonDisabled: () => boolean;
  shop: IShopAtom;
  appointmentForm: IAppointmentForm;
  setAppointmentForm: (value: IAppointmentForm) => void;
  displayedQuestions: string[];
  setDisplayedQuestions: (value: string[]) => void;
  datePage: number;
  setDatePage: (value: number) => void;
  displayedTime: { time: string }[];
  setDisplayedTime: (value: { time: string }[]) => void;
  dates: string[];
  slots: IAppointmentSlots;
  navigate: NavigateFunction;
  handleSelectDate: (date: string) => void;
  handleSelectTime: (time: string) => void;
  addQuestion: (question: string) => void;
  showHeader?: boolean;
  countryCodes: ICountryCurrencyAtom[];
  errors: Record<string, string | null>;
}

export interface CheckoutProps {
  handleBookAppointment: () => Promise<void>;
  handleChangeStep: (newStep: "INFORMATION" | "PAYMENT") => void;
  validateCoupon: () => void;
  shop: IShopAtom;
  token: ITokenAtom;
  appointmentForm: IAppointmentForm;
  setAppointmentForm: (value: IAppointmentForm) => void;
  step: "INFORMATION" | "PAYMENT";
  setStep: (value: "INFORMATION" | "PAYMENT") => void;
  subscription: ISubscriptionAtom;
  navigate: NavigateFunction;
  countryCodes: ICountryCurrencyAtom[];
  errors: Record<string, string | null>;
  handleBack: () => void;
}

export interface CheckoutConfirmationProps {
  shop: IShopAtom;
  appointmentForm: IAppointmentForm;
  setAppointmentForm: (value: IAppointmentForm) => void;
  membership: IMembershipAtom;
  navigate: NavigateFunction;
}
