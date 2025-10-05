import clsx from "clsx";

import type { ScheduleProps } from "@/components/care/interface";
import { limitedTreatmentLocationOptions } from "@/components/care/mock_data";
import ShowIf from "@/components/show-if";

import styles from "./TreatmentJourney.module.scss";

const TreatmentJourney = (props: ScheduleProps) => {
  const { appointmentForm, setAppointmentForm } = props;

  return (
    <div className={styles.treatmentJourney}>
      <span className={styles.treatmentJourney__title}>Plan Your Treatment Journey</span>
      <div className={clsx(styles.treatmentJourney__form, styles.form)}>
        <div className={styles.form__group}>
          <label htmlFor="focus" className={styles.form__label}>
            Where are you planning to seek treatment?
          </label>
          <div className={styles.treatmentJourney__options}>
            {limitedTreatmentLocationOptions.map((option) => (
              <div key={option.value}>
                <ShowIf condition={option.value !== "Others"}>
                  <button
                    type="button"
                    className={
                      appointmentForm.past_locations.split(",").includes(option.value)
                        ? styles.treatmentJourney__optionSelected
                        : styles.treatmentJourney__option
                    }
                    onClick={() => {
                      if (appointmentForm.past_locations.split(",").includes(option.value)) {
                        setAppointmentForm({
                          ...appointmentForm,
                          past_locations: appointmentForm.past_locations
                            .split(",")
                            .filter((loc) => loc !== option.value)
                            .join(","),
                        });
                      } else {
                        setAppointmentForm({
                          ...appointmentForm,
                          past_locations: appointmentForm.past_locations ? `${appointmentForm.past_locations},${option.value}` : option.value,
                        });
                      }
                    }}
                  >
                    <div>{option.label}</div>
                    <input
                      type="checkbox"
                      className={styles.treatmentJourney__checkbox}
                      checked={appointmentForm.past_locations.split(",").includes(option.value)}
                    />
                  </button>
                </ShowIf>
                <ShowIf condition={option.value === "Others"}>
                  <button
                    type="button"
                    className={styles.treatmentJourney__other}
                    onClick={() => {
                      if (appointmentForm.past_locations.split(",").includes(option.value)) {
                        setAppointmentForm({
                          ...appointmentForm,
                          past_locations: appointmentForm.past_locations
                            .split(",")
                            .filter((loc) => loc !== option.value)
                            .join(","),
                        });
                      } else {
                        setAppointmentForm({
                          ...appointmentForm,
                          past_locations: appointmentForm.past_locations ? `${appointmentForm.past_locations},${option.value}` : option.value,
                        });
                      }
                    }}
                  >
                    <div className={styles.treatmentJourney__select}>
                      <div
                        className={
                          appointmentForm.past_locations.split(",").includes(option.value)
                            ? styles.treatmentJourney__optionSelected
                            : styles.treatmentJourney__option
                        }
                      >
                        <div>{option.label}</div>
                        <input
                          type="checkbox"
                          className={styles.treatmentJourney__checkbox}
                          checked={appointmentForm.past_locations.split(",").includes(option.value)}
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Please specify"
                        className={styles.treatmentJourney__other_input}
                        value={appointmentForm.typed_location}
                        onChange={(e) => {
                          if (e.target.value) {
                            // Add others to past locations

                            const pastLocations = appointmentForm.past_locations.split(",");
                            if (!pastLocations.includes("Others")) pastLocations.push("Others");

                            setAppointmentForm({
                              ...appointmentForm,
                              past_locations: pastLocations.join(","),
                              typed_location: e.target.value,
                            });
                          } else {
                            // Remove others from past locations
                            const pastLocations = appointmentForm.past_locations.split(",").filter((loc) => loc !== "Others");

                            setAppointmentForm({
                              ...appointmentForm,
                              past_locations: pastLocations.join(","),
                              typed_location: "",
                            });
                          }
                        }}
                      />
                    </div>
                    <div className={styles.treatmentJourney__other_decoration} />
                  </button>
                </ShowIf>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentJourney;
