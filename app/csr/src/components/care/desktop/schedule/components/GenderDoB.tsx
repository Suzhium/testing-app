import clsx from "clsx";
import moment from "moment";
import Select from "react-select";

import type { ScheduleProps } from "@/components/care/interface";
import { genderOptions, relationshipOptions } from "@/components/care/mock_data";
import ShowIf from "@/components/show-if";

import styles from "./GenderDoB.module.scss";

export default function GenderDoB(props: ScheduleProps) {
  const { appointmentForm, setAppointmentForm, errors } = props;

  return (
    <div className={styles.genderDob}>
      <span className={styles.genderDob__title}>Enter your gender and date of birth</span>
      <span className={styles.genderDob__description}>
        This will help us get everything ready so you can get started with your appointment faster.
      </span>
      <div className={clsx(styles.genderDob__form, styles.form)}>
        <div className={styles.form__group}>
          <label htmlFor="gender" className={styles.form__label}>
            Gender
          </label>
          <Select
            name="gender"
            value={genderOptions.find((gender) => gender.value === appointmentForm.gender)}
            options={genderOptions}
            classNames={{
              container: () => `${styles.select__container}`,
              control: () => `${styles.select__control}`,
            }}
            components={{
              IndicatorSeparator: () => null,
            }}
            placeholder={"Gender"}
            isClearable={false}
            isSearchable={false}
            onChange={(data) =>
              setAppointmentForm({
                ...appointmentForm,
                gender: data?.value || "",
              })
            }
          />
        </div>
        <div className={clsx(styles.form__group, styles.form__dob)}>
          <label htmlFor="dob" className={styles.form__label}>
            Your Age
          </label>
          <input
            placeholder="Input your age"
            type="number"
            min={18}
            max={90}
            className={styles.form__dateInput}
            value={undefined}
            onChange={(event) => {
              const age = event.target.value;
              const dob = moment().subtract(age, "years").format("YYYY-01-01");
              setAppointmentForm({
                ...appointmentForm,
                dob: dob,
              });
            }}
          />
        </div>
        <ShowIf condition={!!errors?.dob}>
          <div className={styles.error}>{errors?.dob}</div>
        </ShowIf>

        <div className={styles.form__group}>
          <label htmlFor="dob" className={styles.form__label}>
            Relationship Status
          </label>
          <Select
            name="relationship_status"
            value={relationshipOptions.find((relation) => relation.value === appointmentForm.relationship_status)}
            options={relationshipOptions}
            classNames={{
              container: () => `${styles.select__container}`,
              control: () => `${styles.select__control}`,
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
        </div>
      </div>
    </div>
  );
}
