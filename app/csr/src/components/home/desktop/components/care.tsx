import type React from "react";

import careAdvocate from "@/assets/home/care/Care_Advocates.png";
import careQuestions from "@/assets/home/care/Care_Questions.png";
import { env } from "@env";

import type { HomeProps } from "../../interface";
import styles from "./care.module.scss";

const Care: React.FC<HomeProps> = (_props) => {
  return (
    <div className={styles.care}>
      <span className={styles.care__title}>Navigate</span>
      <span className={styles.care__description}>Get expert advice for every chapter of life</span>
      <div className={styles.care__content}>
        <img src={careAdvocate} alt="Care Navigator Images" />
        <div className={styles.care__right}>
          <img src={careQuestions} alt="Patient Questions" />
          <span>
            Whether you're considering IVF or learning how to manage menopause, your Care Navigator is here to guide you. They will help you explore
            treatment options, connect with the best doctors and clinics, and support you through each decision. Not sure where to start? Speak to a
            Care Navigator today.
          </span>
          <button
            onClick={() => {
              window.location.replace(`${env.VITE_SSR_URL}/navigate`);
            }}
            type="button"
          >
            Speak to a Care Navigator
          </button>
        </div>
      </div>
    </div>
  );
};

export default Care;
