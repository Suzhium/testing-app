import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, X } from "lucide-react";
import moment from "moment";
import { Fragment, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { appointmentFormAtom } from "@/atoms/appointment";

import styles from "./Confirm.module.scss";
import { DiscardChangesDialog } from "./DiscardChangesDialog";

export default function Confirm({
  onPrevStep,
  handleSubmit,
}: {
  onPrevStep: () => void;
  handleSubmit: () => void;
}) {
  const [appointmentForm] = useAtom(appointmentFormAtom);
  const [discardChangesDialogOpen, setDiscardChangesDialogOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <Fragment>
      <div className={styles.confirm}>
        <div className={styles.confirm__header}>
          <ArrowLeft onClick={onPrevStep} className={styles.confirm__back} />
          <span className={styles.confirm__title}>Review and Confirm</span>
          <X onClick={() => setDiscardChangesDialogOpen(true)} className={styles.confirm__close} />
        </div>
        <div className={styles.confirm__details}>
          <div className={clsx(styles.confirm__focus, styles.focus)}>
            <span className={styles.focus__biggerTitle}>Personal Information</span>
            <div className={styles.space_my_2} />

            <div style={{ flexDirection: "row", gap: "1 rem", display: "flex" }}>
              <div style={{ flex: 1 }}>
                <div className={styles.focus__title}>Gender</div>
                <div className={styles.space_my_1} />
                <div className={styles.focus__value}>{appointmentForm.gender}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className={styles.focus__title}>Age</div>
                <div className={styles.space_my_1} />
                <div className={styles.focus__value}>{moment().diff(moment(appointmentForm.dob), "years")}</div>
              </div>
            </div>
            <div className={styles.space_my_2} />

            <span className={styles.focus__title}>Relationship Status</span>
            <span className={styles.focus__value}>{appointmentForm.relationship_status}</span>
            <div className={styles.space_my_2} />

            <span className={styles.focus__title}>Where You’re Currently Located</span>
            <span className={styles.focus__value}>{appointmentForm.current_location}</span>
          </div>

          <div className={styles.space_my_5} />

          <div className={clsx(styles.confirm__focus, styles.focus)}>
            <span className={styles.focus__biggerTitle}>Treatment Journey</span>
            <div className={styles.space_my_2} />
            <span className={styles.focus__title}>Treatment</span>
            <span className={styles.focus__value}>{appointmentForm.focus_area}</span>
            <div className={styles.space_my_2} />

            <span className={styles.focus__title}>Where You Plan to Get Treatment</span>
            <span className={styles.focus__value}>{appointmentForm.past_locations}</span>
            <div className={styles.space_my_2} />

            <span className={styles.focus__title}>When You Plan to Seek Treatment</span>
            <span className={styles.focus__value}>{appointmentForm.treatment_date_plan}</span>
            <div className={styles.space_my_2} />

            <span className={styles.focus__title}>Additional Information</span>
            <span className={styles.focus__value}>{appointmentForm.additional_information}</span>
          </div>
        </div>
        <div className={styles.confirm__footer}>
          <button onClick={handleSubmit} type="button" className={styles.confirm__button}>
            Confirm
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
