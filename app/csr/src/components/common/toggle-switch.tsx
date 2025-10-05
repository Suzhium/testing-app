import clsx from "clsx";

import styles from "./toggle-switch.module.scss";

export default function ToggleSwitch({
  onToggle,
  toggleState,
}: {
  onToggle: () => void;
  toggleState: boolean;
}) {
  const label = "";
  return (
    <div className={styles.toggle}>
      <div className={styles.toggle__switch} onClick={onToggle}>
        <input type="checkbox" checked={toggleState} readOnly className={styles.toggle__checkbox} name={label} id={label} />
        <label className={clsx(styles.toggle__label, styles.label)} htmlFor={label}>
          <span className={styles.label__switch} />
        </label>
      </div>
    </div>
  );
}
