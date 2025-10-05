import clsx from "clsx";
import { useAtom } from "jotai";
import { X } from "lucide-react";
import moment from "moment";
import { Fragment, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";

import { appointmentFormAtom } from "@/atoms/appointment";
import { genderOptions, relationshipOptions, treatmentLocationOptions } from "@/components/care/mock_data";

import { DiscardChangesDialog } from "./DiscardChangesDialog";
import styles from "./Edit.module.scss";

export default function EditAdditionalInformation({ onNextStep }: { onNextStep: () => void }) {
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [discardChangesDialogOpen, setDiscardChangesDialogOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <Fragment>
      <div className={styles.edit}>
        <div className={styles.edit__header}>
          <span className={styles.edit__title}>Update Details</span>
          <X onClick={() => setDiscardChangesDialogOpen(true)} className={styles.edit__close} />
        </div>
        <div className={styles.edit__content}>
          <div className={styles.personalInformation}>
            <span className={styles.personalInformation__title}>Personal Information</span>

            <div className={clsx(styles.personalInformation__form, styles.form)}>
              <div className={styles.personalInformation__form__group}>
                <span className={styles.personalInformation__form__title}>Gender</span>
                <Select
                  name="gender"
                  value={genderOptions.find((gender) => gender.value === appointmentForm.gender)}
                  options={genderOptions}
                  classNames={{
                    control: () => `${styles.personalInformation__form__select}`,
                  }}
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  onChange={(data) =>
                    setAppointmentForm({
                      ...appointmentForm,
                      gender: data?.value || "",
                    })
                  }
                  placeholder="Select an option"
                  isClearable={false}
                  isSearchable={false}
                />
                <div className={styles.space_my_2} />
                <span className={styles.personalInformation__form__title}>Age</span>
                <div className={styles.space_my_2} />
                <input
                  placeholder="Input your age"
                  type="number"
                  min={18}
                  max={90}
                  className={styles.personalInformation__form__dateInput}
                  value={moment().diff(moment(appointmentForm.dob), "years")}
                  onChange={(event) => {
                    const age = event.target.value;
                    const dob = moment().subtract(age, "years").format("YYYY-01-01");
                    setAppointmentForm({
                      ...appointmentForm,
                      dob: dob,
                    });
                  }}
                />{" "}
                <div className={styles.space_my_2} />
                <span className={styles.personalInformation__form__title}>Relationship Status</span>
                <Select
                  name="relationship_status"
                  value={relationshipOptions.find((relation) => relation.value === appointmentForm.relationship_status)}
                  options={relationshipOptions}
                  classNames={{
                    control: () => `${styles.personalInformation__form__select}`,
                  }}
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  onChange={(data) =>
                    setAppointmentForm({
                      ...appointmentForm,
                      relationship_status: data?.value || "",
                    })
                  }
                  placeholder="Select an option"
                  isClearable={false}
                  isSearchable={false}
                />
                <div className={styles.space_my_2} />
                <span className={styles.personalInformation__form__title}>Where are you currently located?</span>
                <Select
                  name="current_location"
                  value={treatmentLocationOptions.find((option) => appointmentForm.current_location.includes(option.value))}
                  options={treatmentLocationOptions}
                  classNames={{
                    control: () => `${styles.personalInformation__form__select}`,
                  }}
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  onChange={(data) =>
                    setAppointmentForm({
                      ...appointmentForm,
                      current_location: data?.value || "",
                    })
                  }
                  placeholder="Select an option"
                  isClearable={false}
                  isSearchable={true}
                />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.edit__footer}>
          <button
            onClick={onNextStep}
            type="button"
            className={styles.edit__button}
            disabled={!(appointmentForm.gender && appointmentForm.dob && appointmentForm.relationship_status && appointmentForm.current_location)}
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
