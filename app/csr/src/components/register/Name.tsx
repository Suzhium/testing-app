import styles from "./Name.module.scss";

interface passwordProps {
  onChangeStep: (newStep: number) => void;
  firstName: string;
  onNameChange: (name: string) => void;
}

export default function Password({ onChangeStep, firstName, onNameChange }: passwordProps) {
  return (
    <div className={styles.name}>
      <div className={styles.name__container}>
        <span className={styles.name__title}>What would you like us to call you?</span>
        <input value={firstName} onChange={(e) => onNameChange(e.target.value)} className={styles.name__input} placeholder="First Name" />
        <span className={styles.name__terms}>
          By selecting “Agree and Create”, you agree to Zora Health’s <span className={styles.name__important}>Terms & Conditions</span> and{" "}
          <span className={styles.name__important}>Privacy Policy</span>
        </span>
        <button disabled={!firstName} type="submit" onClick={() => onChangeStep(4)} className={styles.name__button}>
          Agree and Create
        </button>
      </div>
    </div>
  );
}
