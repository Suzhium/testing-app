import clsx from "clsx";
import Select from "react-select";

import type { ScheduleProps } from "@/components/care/interface";
import { focusOptions, treatmentDatePlanOptions, treatmentLocationOptions } from "@/components/care/mock_data";
import ShowIf from "@/components/show-if";

import styles from "./TreatmentPlan.module.scss";

const TreatmentPlan = (props: ScheduleProps) => {
  const { appointmentForm, setAppointmentForm, errors } = props;

  return (
    <div className={styles.treatmentPlan}>
      <span className={styles.treatmentPlan__title}>Plan Your Treatment Journey</span>
      <div className={clsx(styles.treatmentPlan__form, styles.form)}>
        <div className={styles.form__group}>
          <label htmlFor="focus" className={styles.form__label}>
            What treatment are you seeking?
          </label>
          <Select
            name="focus"
            value={focusOptions.find((focus) => appointmentForm?.focus_area.includes(focus.value))}
            options={focusOptions}
            classNames={{
              container: () => `${styles.select__container}`,
              control: () => `${styles.detailsForm__select} ${styles.form__select}`,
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
          <ShowIf condition={appointmentForm?.focus_area.includes("Others")}>
            <div className={clsx(styles.treatmentPlan__other__input, errors.focus_area && styles.treatmentPlan__other__error)}>
              <input
                value={appointmentForm.focus_area_other || ""}
                placeholder="Specify treatment"
                onChange={(event) =>
                  setAppointmentForm({
                    ...appointmentForm,
                    focus_area_other: event.target.value,
                  })
                }
              />
            </div>
            <ShowIf condition={!!errors.focus_area}>
              <span className={styles.treatmentPlan__error}>{errors.focus_area}</span>
            </ShowIf>
          </ShowIf>
        </div>
        <div className={styles.form__group}>
          <label htmlFor="gender" className={styles.form__label}>
            When do you plan to seek treatment?
          </label>
          <Select
            name="treatment_date_plan"
            value={treatmentDatePlanOptions.find((option) => option.value === appointmentForm.treatment_date_plan)}
            options={treatmentDatePlanOptions}
            classNames={{
              control: () => `${styles.form__select}`,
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
        </div>

        <div className={styles.form__group}>
          <label htmlFor="dob" className={styles.form__label}>
            Where are you currently located?
          </label>
          <Select
            name="current_location"
            value={treatmentLocationOptions.find((option) => appointmentForm.current_location.includes(option.value))}
            options={treatmentLocationOptions}
            classNames={{
              control: () => `${styles.form__select}`,
            }}
            components={{
              IndicatorSeparator: () => null,
            }}
            styles={{
              menu: (baseStyles, _) => ({
                ...baseStyles,
                maxHeight: "150px",
              }),
              menuList: (baseStyles, _) => ({
                ...baseStyles,
                maxHeight: "150px",
              }),
            }}
            onChange={(data) =>
              setAppointmentForm({
                ...appointmentForm,
                current_location: data?.value ?? "",
                current_location_other: undefined,
              })
            }
            placeholder="Select an option"
            isClearable={false}
            isSearchable={true}
          />
          <ShowIf condition={appointmentForm?.current_location.includes("Others")}>
            <div className={clsx(styles.treatmentPlan__other__input, errors.current_location && styles.treatmentPlan__other__error)}>
              <input
                value={appointmentForm.current_location_other || ""}
                placeholder="Specify country / city"
                onChange={(event) =>
                  setAppointmentForm({
                    ...appointmentForm,
                    current_location_other: event.target.value,
                  })
                }
              />
            </div>
            <ShowIf condition={!!errors.current_location}>
              <span className={styles.treatmentPlan__error}>{errors.current_location}</span>
            </ShowIf>
          </ShowIf>
        </div>
      </div>
    </div>
  );
};

export default TreatmentPlan;
