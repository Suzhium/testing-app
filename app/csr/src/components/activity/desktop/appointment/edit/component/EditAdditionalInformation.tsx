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

export default function EditAdditionalInformation({ onChangeStep, onPrevStep }: { onChangeStep: () => void; onPrevStep: () => void }) {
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
        <div className={styles.edit__content}>
          <X onClick={() => navigate(`/activity/${id}`)} className={styles.edit__close} />
          <div className={styles.focus}>
            <ArrowLeft onClick={onPrevStep} className={styles.back} />
            <span className={styles.focus__title}>Treatment Journey</span>
            <div className={clsx(styles.focus__form, styles.form)}>
              <div className={styles.focus__form__query}>
                <span className={styles.focus__form__title}>Any other information that would help us assist you?</span>
                <span className={styles.focus__form__description}>Let us know your questions or concerns for the best support</span>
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
                  className={styles.focus__form__textarea}
                />
              </div>
              <ShowIf condition={!!displayedQuestions?.length}>
                <div className={clsx(styles.focus__form__suggestedQuestions, styles.focus__suggestedQuestions)}>
                  <span className={styles.focus__suggestedQuestions__title}>Suggested Questions</span>
                  <div className={styles.focus__suggestedQuestions__items}>
                    {displayedQuestions?.map((question) => (
                      <div
                        onClick={() => {
                          if (addQuestion) addQuestion(question);
                        }}
                        className={styles.focus__suggestedQuestions__item}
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
          <button type="button" onClick={onChangeStep} className={styles.edit__button}>
            Next
          </button>
          <div className={styles.space_my_10} />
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
