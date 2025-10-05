import type { FC } from "react";

import { Button } from "@/components/common/button";
import useBreakpoint from "@/hooks/use-breakpoint";

import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentDesktop: FC<ContentProps> = (props) => {
  const { pillars } = props;

  const _breakpoint = useBreakpoint();

  return (
    <div className={styles.select_pillar_desktop__content}>
      <div className={styles.select_pillar_desktop__header}>Select a Pillar to Learn</div>

      <div className={styles.space_mt_5} />

      <div className={styles.select_pillar_desktop__container}>
        {pillars.map((pillar) => (
          <div className={styles.select_pillar_desktop__card} key={pillar.value}>
            <img className={styles.select_pillar_desktop__card_image} src={pillar.image} alt={pillar.title} />
            <div className={styles.select_pillar_desktop__card_title}>{pillar.title}</div>
            <div className={styles.select_pillar_desktop__card_description}>{pillar.desciption}</div>
          </div>
        ))}
      </div>

      <div className={styles.space_mt_16} />

      <div className={styles.select_pillar_desktop__action}>
        <Button className={styles.select_pillar_desktop__action_buttton} size="lg">
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};
