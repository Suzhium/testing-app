import type { IChapterPage } from "@/models";

import styles from "./Paragraph.module.scss";

interface ParagraphProps {
  paragraph: IChapterPage;
}

export default function Paragraph({ paragraph }: ParagraphProps) {
  return (
    <div className={styles.paragraph}>
      <span className={styles.paragraph__title}>{paragraph.title}</span>
      {/* biome-ignore lint: */}
      <div className={styles.paragraph__content} dangerouslySetInnerHTML={{ __html: paragraph.description }} />
      <img className={styles.paragraph__image} src={paragraph.image_urls} alt={paragraph.title} />
    </div>
  );
}
