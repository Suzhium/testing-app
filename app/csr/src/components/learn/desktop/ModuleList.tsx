import { useAtom } from "jotai";
import { ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

import NextArrow from "@/assets/slider/nextButton.svg";
import PrevArrow from "@/assets/slider/previousButton.svg";
import { type ModuleListType, membershipAtom, tokenAtom } from "@/atoms";
import MembershipDialog from "@/components/membership/dialog/MembershipDialog";
import ShowIf from "@/components/show-if";

import styles from "./ModuleList.module.scss";

interface ModuleListProps {
  modules: ModuleListType;
  moduleTitle: string;
  onSelectModule: (id: string) => void;
}

const moduleLabels: { [key: string]: string } = {
  IN_PROGRESS: "Continue Learning",
  MENS_HEALTH: `Men's Health`,
  FEMALE_WELLNESS_HORMONAL_HEALTH: "Female Wellness & Hormonal Health",
  FERTILITY_FAMILY_PLANNING: "Fertility Health & Family Planning",
  PREGNANCY_PARENTING: "Pregnancy & Parenting",
  MENOPAUSE: "Menopause",
};

export default function ModuleList({ modules, onSelectModule, moduleTitle }: ModuleListProps) {
  const slider = useRef<Slider>(null);
  const [membership] = useAtom(membershipAtom);
  const [_token] = useAtom(tokenAtom);
  const [showDialog, setShowDialog] = useState<boolean>(false);
  const [slide, setSlide] = useState<number>(1);
  const [isSliding, setIsSliding] = useState<boolean>(false);
  const handleOpenModule = (id: string, isFree: boolean) => {
    if (membership.membershipName === "basic" && !isFree) {
      setShowDialog(true);
      return;
    }
    onSelectModule(id);
  };

  const startSliding = () => {
    setIsSliding(true);
    setTimeout(() => setIsSliding(false), 800);
  };

  const previousSlide = () => {
    if (!isSliding) {
      setSlide(slide - 1);
      startSliding();
      slider?.current?.slickPrev();
    }
  };

  const nextSlide = () => {
    if (!isSliding) {
      setSlide(slide + 1);
      startSliding();
      slider?.current?.slickNext();
    }
  };

  return (
    <ShowIf condition={modules?.length > 0}>
      {showDialog && <MembershipDialog isOpen={showDialog} onCloseDialog={() => setShowDialog(false)} />}
      <div className={styles.moduleList}>
        <div className={styles.moduleList__header}>
          <span className={styles.moduleList__title}>{moduleLabels[moduleTitle]}</span>
          <div className={styles.moduleList__buttons}>
            <Link className={styles.moduleList__modules} to={`/learn/pillar/${moduleTitle}`}>
              Show ({modules?.length})
            </Link>
            <button type="button" className={styles.moduleList__arrow} disabled={slide <= 1}>
              <img alt="previous arrow" src={PrevArrow} onClick={previousSlide} />
            </button>
            <button type="button" className={styles.moduleList__arrow} disabled={slide >= modules.slice(0, 6).length - 2}>
              <img alt="next arrow" src={NextArrow} onClick={nextSlide} />
            </button>
          </div>
        </div>
        <div className={styles.moduleList__slides}>
          <Slider className={styles.moduleList__slider} infinite={false} variableWidth draggable={false} ref={slider} slidesToScroll={1}>
            {modules.slice(0, 6).map((module) => (
              <div onClick={() => handleOpenModule(module.id, module.is_free)} key={module.title} className={styles.slide}>
                <img alt={`${module.title} thumbnail`} className={styles.slide__image} src={module.header_img_url} />
                <span className={styles.slide__title}>{module.title}</span>
              </div>
            ))}
            <Link to={`/learn/pillar/${moduleTitle}`}>
              <div className={styles.moduleList__seeAll}>
                <span>See All</span>
                <ChevronRight />
              </div>
            </Link>
          </Slider>
        </div>
      </div>
    </ShowIf>
  );
}
