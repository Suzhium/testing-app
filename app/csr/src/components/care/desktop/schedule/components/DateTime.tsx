import clsx from "clsx";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import moment from "moment";
import { useEffect } from "react";

import type { ScheduleProps } from "@/components/care/interface";
import styles from "./DateTime.module.scss";

const variants = {
  enter: { opacity: 0, x: 50 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
};

export default function DateTime(props: Partial<ScheduleProps>) {
  const { datePage, dates, slots, appointmentForm, setDatePage, displayedTime, setDisplayedTime, handleSelectDate, handleSelectTime } = props;
  let dateSlice: string[] = [];

  if (datePage !== undefined) {
    dateSlice = dates?.slice(0 + datePage * 7, 7 + datePage * 7) || [];
  }
  const timeZone = `${moment.tz.guess() && moment().utcOffset() >= 0 ? "+" : "-"}${String(Math.abs(moment().utcOffset()) / 60).padStart(2, "0")}:${String(Math.abs(moment().utcOffset()) % 60).padStart(2, "0")}`;

  useEffect(() => {
    if (slots?.[appointmentForm?.selected_date || ""]) {
      setDisplayedTime?.(slots[appointmentForm?.selected_date || ""] ?? []);
    } else {
      if (dates?.length) handleSelectDate?.(dates[0] || "");
    }
  }, [appointmentForm?.selected_date]);

  return (
    <div className={styles.dateTime}>
      <div className={styles.dateTime__header}>
        <span className={styles.dateTime__title}>Select date and time</span>
        <span className={styles.dateTime__timezone}>All times are shown in GMT {timeZone}</span>
      </div>
      <div className={clsx(styles.dateTime__selection, styles.selection)}>
        <div className={styles.selection__header}>
          <span className={styles.selection__title}>{moment(dateSlice[0], "YYYY-MM-DD").format("MMMM YYYY")}</span>
          <div className={styles.selection__chevrons}>
            <ChevronLeft className={clsx(datePage === 0 && styles.selection__disabled)} onClick={() => setDatePage?.(0)} />
            <ChevronRight className={clsx(datePage === 1 && styles.selection__disabled)} onClick={() => setDatePage?.(1)} />
          </div>
        </div>
        <AnimatePresence mode="wait">
          <m.div
            key={datePage}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2 }}
            className={styles.selection__dates}
          >
            {dateSlice.map((date) => (
              <div
                onClick={() => handleSelectDate?.(date)}
                key={date}
                className={clsx(styles.selection__date, styles.date, date === appointmentForm?.selected_date && styles.date__selected)}
              >
                <span className={styles.date__day}>{moment(date).format("ddd")}</span>
                <span className={styles.date__date}>{moment(date).format("DD")}</span>
              </div>
            ))}
          </m.div>
        </AnimatePresence>
        <div className={styles.selection__times}>
          {displayedTime?.map((time) => (
            <div
              onClick={() => handleSelectTime?.(time.time)}
              key={time.time}
              className={clsx(styles.selection__time, time.time === appointmentForm?.start_date_time && styles.selection__timeSelected)}
            >
              <span>{moment(time.time).local().format("h:mma")}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
