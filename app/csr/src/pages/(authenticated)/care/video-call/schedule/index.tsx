import { useAtom } from "jotai";
import moment from "moment";
import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { countryAtom, countryCodeAtom, currencyAtom, shopAtom, tokenAtom, userAtom } from "@/atoms";
import { DEFAULT_APPOINTMENT_FORM, appointmentFormAtom, datesAtom, slotsAtom } from "@/atoms/appointment";
import { appointmentTimerAtom } from "@/atoms/timer";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import countries from "@/lib/all-countries";
import type { Country } from "@/models";
import { useCheckAppointmentPrice, useUserGetProfileQuery } from "@/query";
import { useCancelAppointment } from "@/query/appointment/cancel-appointment";
import { useCreateAppointment } from "@/query/appointment/create-appointment";
import { useGetSchedule } from "@/query/appointment/get-schedule";

const ScheduleDesktop = lazy(() => import("@/components/care/desktop/schedule/ScheduleDesktop"));
const ScheduleMobile = lazy(() => import("@/components/care/mobile/schedule/ScheduleMobile"));

export function Component() {
  // State
  const [isGenderDobFilled, setIsGenderDobFilled] = useState(true);
  const [, setTimer] = useAtom(appointmentTimerAtom);
  const [slots, setSlots] = useAtom(slotsAtom);
  const [dates, setDates] = useAtom(datesAtom);
  const [shop] = useAtom(shopAtom);
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [user] = useAtom(userAtom);
  const [token] = useAtom(tokenAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [datePage, setDatePage] = useState<number>(0);
  const [displayedTime, setDisplayedTime] = useState<{ time: string }[]>([]);
  const [displayedQuestions, setDisplayedQuestions] = useState<string[]>([]);
  const [, setCountries] = useAtom(countryAtom);
  const [, setCurrencies] = useAtom(currencyAtom);
  const [searchParams] = useSearchParams();
  const [countryCodes, setCountryCodes] = useAtom(countryCodeAtom);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  // Hooks
  const navigate = useNavigate();
  const breakpoint = useBreakpoint();

  // Query
  const getSchedule = useGetSchedule();
  const getProfile = useUserGetProfileQuery();
  const createAppointment = useCreateAppointment();
  const checkAppointmentPrice = useCheckAppointmentPrice();
  const cancelAppointment = useCancelAppointment();

  // Functions
  const fetchSchedule = async () => {
    const [{ data }, checkAppointmentPriceResult] = await Promise.all([
      getSchedule.mutateAsync({
        start_time: moment().add(3, "days").format("YYYY-MM-DDTHH:mm:ss.SSS[Z]"),
        end_time: moment().add(30, "days").format("YYYY-MM-DDTHH:mm:ss.SSS[Z]"),
      }),
      checkAppointmentPrice.mutateAsync(),
    ]);
    setSlots(data.slots);
    setDates(Object.keys(data.slots));

    let discount = 0;
    let discount_code = "";
    let discount_type = "";
    let final_price = shop.shopPolicy?.appointment_price_cents || 0;
    if (checkAppointmentPriceResult.data?.amount_cents === 0) {
      discount = shop.shopPolicy?.appointment_price_cents || 0;
      discount_code = checkAppointmentPriceResult.data?.benefit_name;
      discount_type = "membership";
      final_price = 0;
    }

    await setAppointmentForm({
      ...DEFAULT_APPOINTMENT_FORM,
      price: shop.shopPolicy?.appointment_price_cents || 0,
      discount,
      discount_code,
      discount_type,
      final_price,
      email: token.role === "user" ? user.email : null,
      name: token.role === "user" ? `${user.firstName} ${user.lastName}` : null,
      gender: token.role === "user" ? user.gender : "",
      dob: token.role === "user" ? user.dob : "",
      isInitialized: true,
    });
  };

  const handleNextStep = useCallback(async () => {
    if (appointmentForm.step === 5) {
      navigate("/care/video-call/checkout");
      return;
    }

    if (appointmentForm.step === 1) {
      await handleCreateAppointment();
    } else {
      setAppointmentForm({
        ...appointmentForm,
        step: appointmentForm.step + 1,
      });
    }
  }, [appointmentForm.step, appointmentForm]);

  const handleCreateAppointment = async () => {
    setIsLoading(true);
    try {
      const { data } = await createAppointment.mutateAsync({ ...appointmentForm });

      await setAppointmentForm({
        ...appointmentForm,
        appointment_id: data.id,
        isInitialized: true,
      });

      toast.info("Reserving appointment slot...");

      await setAppointmentForm({
        ...appointmentForm,
        appointment_id: data.id,
        isInitialized: true,
        step: appointmentForm.step + 1,
      });
    } catch {
      toast.error("Failed to reserve appointment slot. Please try again...");
    } finally {
      setIsLoading(false);
    }
  };

  const checkProfile = async () => {
    if (token.role === "user") {
      setAppointmentForm({
        ...appointmentForm,
        name: user.firstName,
        email: user.email,
      });
    }

    const { data } = await getProfile.refetch();
    if (data?.data.dob === "0001-01-01" || !data?.data.gender) {
      setIsGenderDobFilled(false);

      return;
    }

    setAppointmentForm({
      ...appointmentForm,
      dob: data.data.dob === "0001-01-01" ? "" : data.data.dob,
      gender: data.data.gender,
    });
  };

  const isButtonDisabled = () => {
    if (appointmentForm.step === 1) {
      return !(appointmentForm.selected_date && appointmentForm.start_date_time);
    }

    if (appointmentForm.step === 2) {
      const dob = /^\d{4}-\d{2}-\d{2}$/.test(appointmentForm.dob)
        ? moment(appointmentForm.dob, "YYYY-MM-DD").format("YYYY-MM-DD")
        : moment(appointmentForm.dob, "DD/MM/YYYY").format("YYYY-MM-DD");
      const isAgeWithinRange = moment().diff(dob, "years") >= 18 && moment().diff(dob, "years") <= 90;

      return !(appointmentForm.dob && appointmentForm.gender && appointmentForm.relationship_status && isAgeWithinRange);
    }

    if (appointmentForm.step === 3) {
      let isCorrectFocusArea = true;
      if (appointmentForm.focus_area === "Others" && !appointmentForm.focus_area_other) {
        isCorrectFocusArea = false;
      }

      let isCorrectCurrentLocation = true;
      if (appointmentForm.current_location === "Others" && !appointmentForm.current_location_other) {
        isCorrectCurrentLocation = false;
      }

      return !(
        appointmentForm.focus_area &&
        isCorrectFocusArea &&
        appointmentForm.treatment_date_plan &&
        appointmentForm.current_location &&
        isCorrectCurrentLocation
      );
    }

    if (appointmentForm.step === 4) {
      return appointmentForm.past_locations.length === 0 || (appointmentForm.past_locations.includes("Others") && !appointmentForm.typed_location);
    }

    if (appointmentForm.step === 5) {
      return !appointmentForm.additional_information;
    }

    return false;
  };

  const handleSelectDate = async (date: string) => {
    setAppointmentForm({
      ...appointmentForm,
      selected_date: date,
    });
  };

  const handleSelectTime = async (time: string) => {
    setAppointmentForm({
      ...appointmentForm,
      start_date_time: time,
      end_date_time: moment(time).add(30, "minutes").format(),
    });
  };

  const addQuestion = (question: string) => {
    setAppointmentForm({
      ...appointmentForm,
      additional_information: appointmentForm.additional_information ? `${appointmentForm.additional_information}\n${question}` : question,
    });
  };

  const handlePrevPage = async () => {
    if (appointmentForm.step === 2) {
      toast.warning("Releasing appointment slot. Please wait...");
      setDisplayedTime([]);
      setDates([]);
      setSlots({});

      try {
        await cancelAppointment.mutateAsync({ appointment_id: appointmentForm.appointment_id });
      } catch {
        console.error("Failed to cancel appointment");
      }

      try {
        await fetchSchedule();
      } catch {
        console.error("Failed to fetch schedule");
      }

      setAppointmentForm({ ...appointmentForm, appointment_id: "", start_date_time: "", selected_date: "", end_date_time: "" });
    }

    setAppointmentForm({
      ...appointmentForm,
      step: appointmentForm.step - 1 < 1 ? 1 : appointmentForm.step - 1,
    });
  };

  const fetchCountries = async () => {
    setCountries(
      countries.map((country: Country) => ({
        value: country.code,
        label: country.name,
      })),
    );

    setCurrencies(
      countries.map((country: Country) => ({
        value: country.currency.code,
        label: country.currency.name,
      })),
    );

    setCountryCodes(
      countries.map((country: Country) => ({
        label: `${country.name} (+${country.phone_code})`,
        value: country.phone_code,
      })),
    );
  };

  const init = async () => {
    await Promise.all([fetchSchedule(), checkProfile(), fetchCountries()]);

    setTimer(600);

    // Populate appointment form data if specified in the URL
    const appointmentFormCache = searchParams.get("_aptfm");
    if (appointmentFormCache) {
      const appointmentFormData = JSON.parse(atob(appointmentFormCache));
      setAppointmentForm({
        ...appointmentForm,
        ...appointmentFormData,
      });
    }
  };

  useEffect(() => {
    let newErrors = { ...errors };

    if (appointmentForm.dob && appointmentForm.dob !== "0001-01-01") {
      // Check birth date validity
      const dob = /^\d{4}-\d{2}-\d{2}$/.test(appointmentForm.dob)
        ? moment(appointmentForm.dob, "YYYY-MM-DD").format("YYYY-MM-DD")
        : moment(appointmentForm.dob, "DD/MM/YYYY").format("YYYY-MM-DD");
      const isAgeWithinRange = moment().diff(dob, "years") >= 18 && moment().diff(dob, "years") <= 90;
      if (!isAgeWithinRange) {
        newErrors = { ...newErrors, dob: "Age must be between 18 and 90 years" };
      } else {
        newErrors = { ...newErrors, dob: null };
      }
    }

    if (appointmentForm.focus_area === "Others" && !appointmentForm.focus_area_other) {
      newErrors = { ...newErrors, focus_area: "Required field" };
    } else {
      newErrors = { ...newErrors, focus_area: null };
    }

    if (appointmentForm.current_location === "Others" && !appointmentForm.current_location_other) {
      newErrors = { ...newErrors, current_location: "Required field" };
    } else {
      newErrors = { ...newErrors, current_location: null };
    }

    setErrors(newErrors);
  }, [appointmentForm]);

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <ScheduleDesktop
            handlePrevPage={handlePrevPage}
            step={appointmentForm.step}
            handleNextPage={handleNextStep}
            isGenderDobFilled={isGenderDobFilled}
            isLoading={isLoading}
            isButtonDisabled={isButtonDisabled}
            shop={shop}
            appointmentForm={appointmentForm}
            setAppointmentForm={setAppointmentForm}
            displayedQuestions={displayedQuestions}
            setDisplayedQuestions={setDisplayedQuestions}
            datePage={datePage}
            setDatePage={setDatePage}
            displayedTime={displayedTime}
            setDisplayedTime={setDisplayedTime}
            dates={dates}
            slots={slots}
            navigate={navigate}
            handleSelectDate={handleSelectDate}
            handleSelectTime={handleSelectTime}
            addQuestion={addQuestion}
            countryCodes={countryCodes}
            errors={errors}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <ScheduleMobile
            handlePrevPage={handlePrevPage}
            step={appointmentForm.step}
            handleNextPage={handleNextStep}
            isGenderDobFilled={isGenderDobFilled}
            isLoading={isLoading}
            isButtonDisabled={isButtonDisabled}
            shop={shop}
            appointmentForm={appointmentForm}
            setAppointmentForm={setAppointmentForm}
            displayedQuestions={displayedQuestions}
            setDisplayedQuestions={setDisplayedQuestions}
            datePage={datePage}
            setDatePage={setDatePage}
            displayedTime={displayedTime}
            setDisplayedTime={setDisplayedTime}
            dates={dates}
            slots={slots}
            navigate={navigate}
            handleSelectDate={handleSelectDate}
            handleSelectTime={handleSelectTime}
            addQuestion={addQuestion}
            countryCodes={countryCodes}
            errors={errors}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
