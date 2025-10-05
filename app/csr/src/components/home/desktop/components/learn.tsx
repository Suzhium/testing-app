import { CircleArrowRight } from "lucide-react";
import type React from "react";
import { useRef } from "react";
import Slider from "react-slick";

import FertilityFamilyPlanning from "@/assets/home/learn/Fertility_Family_Planning.webp";
import Menopause from "@/assets/home/learn/Menopause.webp";
import MensHealth from "@/assets/home/learn/Mens_Health.webp";
import PregnancyParenting from "@/assets/home/learn/Pregnancy_Parenting.webp";
import FemaleWellnessHormonalHealth from "@/assets/home/learn/Reproductive_Hormonal_Health.webp";
import NextArrow from "@/assets/slider/nextButton.svg";
import PrevArrow from "@/assets/slider/previousButton.svg";

import type { HomeProps } from "../../interface";
import styles from "./learn.module.scss";

const modules = [
  {
    title: "Fertility Health & Family Planning",
    imageUrl: FertilityFamilyPlanning,
    link: "/learn/pillar/FERTILITY_FAMILY_PLANNING",
  },
  {
    title: "Pregnancy & Parenting",
    imageUrl: PregnancyParenting,
    link: "/learn/pillar/PREGNANCY_PARENTING",
  },
  {
    title: `Men's Health`,
    imageUrl: MensHealth,
    link: "/learn/pillar/MENS_HEALTH",
  },
  {
    title: "Menopause",
    imageUrl: Menopause,
    link: "/learn/pillar/MENOPAUSE",
  },
  {
    title: "Female Wellness & Hormonal Health",
    imageUrl: FemaleWellnessHormonalHealth,
    link: "/learn/pillar/FEMALE_WELLNESS_HORMONAL_HEALTH",
  },
];

const Learn: React.FC<HomeProps> = (props) => {
  const { navigate } = props;

  const slider = useRef<Slider>(null);
  return (
    <div className={styles.learn}>
      <span className={styles.learn__title}>Learn</span>
      <div className={styles.learn__header}>
        <span className={styles.learn__description}>Hand-holding you through every life stage</span>
        <div className={styles.learn__buttons}>
          <img alt="previous arrow" src={PrevArrow} onClick={() => slider?.current?.slickPrev()} />
          <img alt="next arrow" src={NextArrow} onClick={() => slider?.current?.slickNext()} />
        </div>
      </div>
      <div className={styles.learn__slides}>
        <Slider ref={slider} slidesToShow={4} slidesToScroll={1} variableWidth>
          {modules.map((module) => (
            <div key={module.title} onClick={() => navigate(module.link)} className={styles.slide}>
              <div className={styles.slide__header}>
                <span className={styles.slide__title}>{module.title}</span>
                <CircleArrowRight />
              </div>
              <img alt={`${module.title} thumbnail`} className={styles.slide__image} src={module.imageUrl} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Learn;
