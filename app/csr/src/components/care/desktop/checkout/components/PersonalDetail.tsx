import clsx from "clsx";
import Select from "react-select";

import type { CheckoutProps } from "@/components/care/interface";
import ShowIf from "@/components/show-if";

import styles from "./PersonalDetail.module.scss";

export default function PersonalDetail(props: CheckoutProps) {
  const { appointmentForm, setAppointmentForm, countryCodes, errors } = props;

  return (
    <div className={styles.personalDetails}>
      <span className={styles.personalDetails__title}>Personal Details</span>
      <div className={clsx(styles.personalDetails__input, appointmentForm.name && styles.personalDetails__filled)}>
        <input
          value={appointmentForm.name || ""}
          onChange={(event) =>
            setAppointmentForm({
              ...appointmentForm,
              name: event.target.value,
            })
          }
        />
        <label htmlFor="last_name">Name *</label>
      </div>
      <div className={clsx(styles.personalDetails__input, appointmentForm.email && styles.personalDetails__filled)}>
        <input
          value={appointmentForm.email || ""}
          onChange={(event) =>
            setAppointmentForm({
              ...appointmentForm,
              email: event.target.value,
            })
          }
        />
        <label htmlFor="last_name">Email *</label>
      </div>
      <ShowIf condition={!!appointmentForm.email && !!errors?.email}>
        <div className={styles.error}>{errors?.email}</div>
      </ShowIf>

      <div className={styles.form__section}>
        <div className={clsx(styles.form__input, styles.form__countryCode)}>
          <div className={styles.form__countryCode__label}>Country Code*</div>
          <Select
            name="phone_country_code"
            value={countryCodes.find((countryCode) => countryCode.value === appointmentForm.country_code)}
            onChange={(data) =>
              setAppointmentForm({
                ...appointmentForm,
                country_code: data?.value || "",
              })
            }
            options={countryCodes}
            classNames={{
              control: () => `${styles.form__countryCode__selectContainer}`,
            }}
            components={{
              IndicatorSeparator: () => null,
            }}
            isClearable={false}
            isSearchable={true}
          />
        </div>
      </div>
      <div className={styles.form__section}>
        <div className={clsx(styles.personalDetails__input, appointmentForm.phone_number && styles.personalDetails__filled)}>
          <input
            value={appointmentForm.phone_number || ""}
            className={styles.form__phoneNumber}
            onChange={(event) => {
              const value = event.target.value;
              if (/^[0-9\s\-()]*$/.test(value)) {
                setAppointmentForm({
                  ...appointmentForm,
                  phone_number: value,
                });
              }
            }}
          />
          <label className={styles.form__phoneNumber__label} htmlFor="last_name">
            Phone Number *
          </label>
        </div>
      </div>
    </div>
  );
}
