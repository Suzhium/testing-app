import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, X } from "lucide-react";
import { Fragment, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";

import { appointmentFormAtom } from "@/atoms/appointment";
import { focusOptions, limitedTreatmentLocationOptions, treatmentDatePlanOptions } from "@/components/care/mock_data";
import ShowIf from "@/components/show-if";

import { DiscardChangesDialog } from "./DiscardChangesDialog";
import styles from "./Edit.module.scss";

export default function EditPersonalInformation({ onChangeStep, onPrevStep }: { onChangeStep: () => void; onPrevStep: () => void }) {
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [discardChangesDialogOpen, setDiscardChangesDialogOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <Fragment>
      <div className={styles.edit}>
        <div className={styles.edit__content}>
          <X onClick={() => navigate(`/activity/${id}`)} className={styles.edit__close} />
          <div className={styles.focus}>
            <ArrowLeft onClick={onPrevStep} className={styles.back} />
            <span className={styles.treatmentJourney__title}>Treatment Journey</span>
            <div className={clsx(styles.treatmentJourney__form, styles.form)}>
              <div className={styles.treatmentJourney__form__query}>
                <span className={styles.treatmentJourney__form__title}>What treatment are you seeking?</span>
                <div className={styles.space_my_2} />
                <Select
                  name="focus"
                  value={focusOptions.find((focus) => appointmentForm?.focus_area.includes(focus.value))}
                  options={focusOptions}
                  classNames={{
                    container: () => `${styles.treatmentJourney__select__container}`,
                    control: () => `${styles.treatmentJourney__detailsForm__select} ${styles.treatmentJourney__form__select}`,
                  }}
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  onChange={(data) => {
                    if (setAppointmentForm && appointmentForm)
                      setAppointmentForm({
                        ...appointmentForm,
                        focus_area: data?.value ?? "",
                        focus_area_other: undefined,
                      });
                  }}
                  placeholder={"Focus Area"}
                  isClearable={false}
                  isSearchable={false}
                />
                <div className={styles.space_my_4} />

                <span className={styles.treatmentJourney__form__title}>When do you plan to seek treatment?</span>
                <div className={styles.space_my_2} />
                <Select
                  name="treatment_date_plan"
                  value={treatmentDatePlanOptions.find((option) => option.value === appointmentForm.treatment_date_plan)}
                  options={treatmentDatePlanOptions}
                  classNames={{
                    control: () => `${styles.treatmentJourney__form__select}`,
                  }}
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  onChange={(data) =>
                    setAppointmentForm({
                      ...appointmentForm,
                      treatment_date_plan: data?.value ?? "",
                    })
                  }
                  placeholder="Select an option"
                  isClearable={false}
                  isSearchable={false}
                />
                <div className={styles.space_my_4} />

                <span className={styles.treatmentJourney__form__title}>Which countries are you planning to get the treatment in?</span>
                <div className={styles.space_my_2} />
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
