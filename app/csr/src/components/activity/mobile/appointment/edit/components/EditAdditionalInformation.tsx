import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, X } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { appointmentFormAtom } from "@/atoms/appointment";
import { suggestedQuestions } from "@/components/care/mock_data";
import ShowIf from "@/components/show-if";

import { DiscardChangesDialog } from "./DiscardChangesDialog";
import styles from "./Edit.module.scss";

export default function EditAdditionalInformation({ onNextStep, onPrevStep }: { onNextStep: () => void; onPrevStep: () => void }) {
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [displayedQuestions, setDisplayedQuestions] = useState<string[]>([]);
  const [discardChangesDialogOpen, setDiscardChangesDialogOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  const addQuestion = (question: string) => {
    setAppointmentForm({
      ...appointmentForm,
      additional_information: appointmentForm.additional_information ? `${appointmentForm.additional_information}\n${question}` : question,
    });
  };

  useEffect(() => {
    if (setDisplayedQuestions) setDisplayedQuestions(suggestedQuestions[appointmentForm?.focus_area ?? ""] || []);
  }, [appointmentForm?.focus_area]);

  return (
    <Fragment>
      <div className={styles.edit}>
        <div className={styles.edit__header}>
          <ArrowLeft onClick={onPrevStep} className={styles.back} />
          <span className={styles.edit__title}>Update Details</span>
          <X onClick={() => setDiscardChangesDialogOpen(true)} className={styles.edit__close} />
        </div>
        <div className={styles.edit__content}>
          <div className={styles.focus}>
            <span className={styles.focus__title}>Any other information that would help us assist you?</span>

            <div className={clsx(styles.focus__form, styles.form)}>
              <div className={styles.focus__form__group}>
                <span className={styles.focus__form__description}>Let us know your questions or concerns for the best support</span>
                <textarea
                  value={appointmentForm?.additional_information}
                  onChange={(event) => {
                    if (setAppointmentForm && appointmentForm)
                      setAppointmentForm({
                        ...appointmentForm,
                        additional_information: event.target.value,
                      });
                  }}
                  name="query"
                  rows={5}
                  className={styles.focus__form__textarea}
                />
              </div>
              <ShowIf condition={!!displayedQuestions?.length}>
                <div className={clsx(styles.focus__form__suggestions, styles.focus__suggestions)}>
                  <span className={styles.focus__suggestions__title}>Suggested Questions</span>
                  <div className={styles.focus__suggestions__items}>
                    {displayedQuestions?.map((question) => (
                      <div
                        onClick={() => {
                          if (addQuestion) addQuestion(question);
                        }}
                        className={styles.focus__suggestions__suggestion}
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
        </div>
        <div className={styles.edit__footer}>
          <button
            onClick={onNextStep}
            type="button"
            className={styles.edit__button}
            disabled={!(appointmentForm.focus_area && appointmentForm.additional_information)}
          >
            Next
          </button>
        </div>
      </div>
      <DiscardChangesDialog
        isOpen={discardChangesDialogOpen}
        onConfirm={() => {
          navigate(`/activity/${id}`);
        }}
        onCancel={() => setDiscardChangesDialogOpen(false)}
      />
    </Fragment>
  );
}
