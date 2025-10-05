import type { IChapterPage } from "@/models";

import styles from "./paragraph.module.scss";

interface paragraphProps {
  paragraph: IChapterPage;
}

export default function Paragraph({ paragraph }: paragraphProps) {
  return (
    <div className={styles.paragraph}>
      <span className={styles.paragraph__title}>{paragraph.title}</span>
      {/* biome-ignore lint: */}
      <div className={styles.paragraph__description} dangerouslySetInnerHTML={{ __html: paragraph.description }} />
      <img className={styles.paragraph__image} alt={paragraph.title} src={paragraph.image_urls} />
    </div>
  );
}
