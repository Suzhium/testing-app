import clsx from "clsx";
import moment from "moment";
import { useEffect } from "react";

import type { ScheduleProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";

import styles from "./DateTime.module.scss";

export default function DateTime(props: Partial<ScheduleProps>) {
  const { slots, dates, displayedTime, setDisplayedTime, appointmentForm, handleSelectDate, handleSelectTime } = props;

  const timeZone = `${moment.tz.guess() && moment().utcOffset() >= 0 ? "+" : "-"}${String(Math.abs(moment().utcOffset()) / 60).padStart(2, "0")}:${String(Math.abs(moment().utcOffset()) % 60).padStart(2, "0")}`;

  useEffect(() => {
    if (slots?.[appointmentForm?.selected_date || ""] && setDisplayedTime) {
      setDisplayedTime(slots[appointmentForm?.selected_date || ""] ?? []);
    } else {
      if (dates?.length) handleSelectDate?.(dates[0] || "");
    }
  }, [appointmentForm?.selected_date]);

  return (
    <div className={styles.dateTime}>
      <div className={styles.dateTime__header}>
        <span className={styles.dateTime__title}>Select date and time</span>
        <span className={styles.dateTime__description}>All timings are displayed in GMT {timeZone}</span>
      </div>
      <div className={styles.dateTime__date}>
        <span className={styles.dateTime__month}>{moment(dates?.[0], "YYYY-MM-DD").format("MMMM YYYY")}</span>
        <div className={styles.dateTime__dates}>
          {dates?.map((date, index) => (
            <div key={date}>
              <div
                onClick={() => handleSelectDate?.(date)}
                className={clsx(styles.dateTime__date, styles.date, appointmentForm?.selected_date === date && styles.date__selected)}
              >
                <span className={styles.date__day}>{moment(date).format("ddd")}</span>
                <span className={styles.date__date}>{moment(date).format("DD")}</span>
              </div>
              <ShowIf condition={index === dates.length - 1}>
                <div className={styles.space_mx_4} />
              </ShowIf>
            </div>
          ))}
        </div>
        <div className={styles.dateTime__times}>
          <ShowIf condition={!!appointmentForm?.selected_date}>
            {displayedTime?.map((time) => (
              <div
                onClick={() => handleSelectTime?.(time.time)}
                key={time.time}
                className={clsx(styles.dateTime__time, appointmentForm?.start_date_time === time.time && styles.dateTime__timeSelected)}
              >
                <span>{moment(time.time).local().format("h:mma")}</span>
              </div>
            ))}
          </ShowIf>
          <ShowIf condition={!appointmentForm?.selected_date}>
            <span className={styles.dateTime__empty}>Select a Date for your Appointment</span>
          </ShowIf>
        </div>
      </div>
    </div>
  );
}
