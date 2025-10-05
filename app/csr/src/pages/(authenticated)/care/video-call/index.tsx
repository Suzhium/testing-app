import { env } from "@env";
import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import styles from "./VideoCall.module.scss";

const focusArea = [
  "Men's Health",
  "Female Wellness & Hormonal Health",
  "Fertility Health & Family Planning",
  "Pregnancy & Parenting",
  "Menopause",
  "General Enquiries",
];

export function Component() {
  const navigate = useNavigate();
  const [selectedFocus, setSelectedFocus] = useState<string>("");
  const goToForm = () => {
    navigate(`/care/video-call/form/${selectedFocus}`);
  };

  return (
    <div className={styles.videoCall}>
      <div className={styles.videoCall__container}>
        <div className={styles.videoCall__headerContainer}>
          <Link to={{ pathname: `${env.VITE_SSR_URL}/navigate` }}>
            <ArrowLeft />
          </Link>
          <span className={styles.videoCall__header}>Choose a Focus Area</span>
        </div>
        <span className={styles.videoCall__description}>
          Select a focus area to help your Care Navigator prepare and make the most of your time together
        </span>
        {focusArea.map((focus) => (
          <div
            onClick={() => setSelectedFocus(focus)}
            className={clsx(selectedFocus === focus && styles.videoCall__active, styles.videoCall__focus)}
            key={focus}
          >
            <span>{focus}</span>
          </div>
        ))}
        <button disabled={selectedFocus === ""} type="submit" className={styles.videoCall__submitButton} onClick={goToForm}>
          Next
        </button>
      </div>
    </div>
  );
}
