import { useAtom } from "jotai";
import { X } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { appointmentFormAtom, datesAtom, slotsAtom } from "@/atoms/appointment";
import DateTime from "@/components/care/mobile/schedule/components/DateTime";

import styles from "./Reschedule.module.scss";

export default function Reschedule({
  onChangeStep,
}: {
  onChangeStep: () => void;
}) {
  const [slots, _setSlots] = useAtom(slotsAtom);
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [displayedTime, setDisplayedTime] = useState<{ time: string }[]>([]);
  const [dates, _setDates] = useAtom(datesAtom);

  const navigate = useNavigate();
  const { id } = useParams();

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
  return (
    <div className={styles.reschedule}>
      <div className={styles.reschedule__header}>
        <span className={styles.reschedule__title}>Reschedule Appointment</span>
        <X onClick={() => navigate(`/activity/${id}`)} className={styles.reschedule__close} />
      </div>
      <div className={styles.reschedule__content}>
        <DateTime
          slots={slots}
          dates={dates}
          displayedTime={displayedTime}
          setDisplayedTime={setDisplayedTime}
          appointmentForm={appointmentForm}
          handleSelectDate={handleSelectDate}
          handleSelectTime={handleSelectTime}
        />
      </div>
      <div className={styles.reschedule__footer}>
        <button
          disabled={!(appointmentForm.selected_date && appointmentForm.start_date_time)}
          type="button"
          onClick={onChangeStep}
          className={styles.reschedule__button}
        >
          Next
        </button>
      </div>
    </div>
  );
}
