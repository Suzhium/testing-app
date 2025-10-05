import { MoveLeftIcon } from "lucide-react";
import type { FC } from "react";

import { Button } from "@/components/common/button";
import useBreakpoint from "@/hooks/use-breakpoint";

import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = (props) => {
  const { pillars } = props;

  const _breakpoint = useBreakpoint();

  return (
    <div className={styles.select_pillar_mobile__content}>
      <div className={styles.select_pillar_mobile__header}>
        <MoveLeftIcon className={styles.select_pillar_mobile__header_back} />
        <div className={styles.select_pillar_mobile__header_text}>Select a Pillar to Learn</div>
      </div>

      <div className={styles.space_mt_5} />

      <div className={styles.select_pillar_mobile__container}>
        {pillars.map((pillar) => (
          <div className={styles.select_pillar_mobile__card_selected} key={pillar.value}>
            <img className={styles.select_pillar_mobile__card_image} src={pillar.image} alt={pillar.title} />
            <div className={styles.select_pillar_mobile__card_title}>{pillar.title}</div>
            <div className={styles.select_pillar_mobile__card_description}>{pillar.desciption}</div>
          </div>
        ))}
      </div>

      <div className={styles.space_mt_32} />

      <div className={styles.select_pillar_mobile__action}>
        <Button className={styles.select_pillar_mobile__action_buttton} size="lg">
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};
