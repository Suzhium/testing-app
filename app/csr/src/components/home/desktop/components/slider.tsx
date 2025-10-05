import clsx from "clsx";
import type React from "react";
import Slide from "react-slick";

import { env } from "@env";

import type { HomeProps } from "../../interface";
import styles from "./slider.module.scss";

const Slider: React.FC<HomeProps> = (props) => {
  const { navigate } = props;

  return (
    <div>
      <Slide
        dots={true}
        arrows={false}
        autoplay={true}
        rtl={false}
        autoplaySpeed={5000}
        dotsClass={styles.dots}
        customPaging={() => <div className={styles.dots__item} />}
        centerPadding="100px"
      >
        <div className={styles.slide__container}>
          <div className={styles.slide__content}>
            <div className={styles.slide__title}>Navigate</div>
            <div className={styles.slide__description}>
              From family planning to managing menopause, your Care Navigator guides you and helps you make informed decisions every step of the way.
            </div>
            <button
              type="button"
              onClick={() => {
                window.location.replace(`${env.VITE_SSR_URL}/navigate`);
              }}
              className={styles.slide__button}
            >
              Speak with a Care Navigator
            </button>
          </div>
          <div className={clsx(styles.slide__image, styles.slide__care)} />
        </div>
        <div className={styles.slide__container}>
          <div className={styles.slide__content}>
            <div className={styles.slide__title}>Learn</div>
            <div className={styles.slide__description}>
              Whether you’re starting a family, navigating pregnancy, or managing menopause, all the information you need is at your fingertips.
            </div>
            <button type="button" onClick={() => navigate("/learn")} className={styles.slide__button}>
              Start Now
            </button>
          </div>
          <div className={clsx(styles.slide__image, styles.slide__learn)} />
        </div>
        <div className={styles.slide__container}>
          <div className={styles.slide__content}>
            <div className={styles.slide__title}>Shop</div>
            <div className={styles.slide__description}>
              Curated products and services tailored to specific health needs, sourced from trusted brands and experts.
            </div>
            <button type="submit" onClick={() => navigate("/shop")} className={styles.slide__button}>
              Shop Now
            </button>
          </div>
          <div className={clsx(styles.slide__image, styles.slide__shop)} />
        </div>
      </Slide>
    </div>
  );
};

export default Slider;
