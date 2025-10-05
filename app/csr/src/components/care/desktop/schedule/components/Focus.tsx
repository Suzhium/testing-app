import clsx from "clsx";
import { useEffect } from "react";

import type { ScheduleProps } from "@/components/care/interface";
import { suggestedQuestions } from "@/components/care/mock_data";
import ShowIf from "@/components/show-if";

import styles from "./Focus.module.scss";

export default function Focus(props: Partial<ScheduleProps>) {
  const { appointmentForm, setAppointmentForm, displayedQuestions, setDisplayedQuestions, addQuestion } = props;

  useEffect(() => {
    if (setDisplayedQuestions) setDisplayedQuestions(suggestedQuestions[appointmentForm?.focus_area ?? ""] || []);
  }, [appointmentForm?.focus_area]);

  return (
    <div className={styles.focus}>
      <span className={styles.focus__title}>Any other information that would help us assist you?</span>
      <div className={clsx(styles.focus__form, styles.form)}>
        <div className={styles.form__query}>
          <span className={styles.form__description}>Let us know your questions or concerns for the best support</span>
          <textarea
            onChange={(event) => {
              if (setAppointmentForm && appointmentForm)
                setAppointmentForm({
                  ...appointmentForm,
                  additional_information: event.target.value,
                });
            }}
            value={appointmentForm?.additional_information}
            name="query"
            rows={5}
            className={styles.form__textarea}
          />
        </div>
        <ShowIf condition={!!displayedQuestions?.length}>
          <div className={clsx(styles.form__suggestedQuestions, styles.suggestedQuestions)}>
            <span className={styles.suggestedQuestions__title}>Suggested Questions</span>
            <div className={styles.suggestedQuestions__items}>
              {displayedQuestions?.map((question) => (
                <div
                  onClick={() => {
                    if (addQuestion) addQuestion(question);
                  }}
                  className={styles.suggestedQuestions__item}
                  key={question}
                >
                  {question}
                </div>
              ))}
            </div>
          </div>
        </ShowIf>
      </div>
    </div>
  );
}
