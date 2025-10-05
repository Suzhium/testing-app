import clsx from "clsx";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import ShowIf from "@/components/show-if";

import styles from "./ProductField.module.scss";

interface ProductFieldProps {
  title: string;
  content: string;
  isLast: boolean;
}

export default function ProductField({ title, content }: ProductFieldProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  return (
    <div className={styles.productField}>
      <div onClick={() => setIsExpanded(!isExpanded)} className={clsx(styles.productField__accordion, styles.productField__bottom_border)}>
        <span className={styles.productField__title}>{title}</span>
        {isExpanded ? <Minus /> : <Plus />}
      </div>
      <ShowIf condition={isExpanded}>
        <br />
        {content.split("\n").map((line, index) => (
          // biome-ignore lint:
          <Markdown key={`${title}-${index}`} remarkPlugins={[remarkGfm]} className={styles.productField__content}>
            {line}
          </Markdown>
        ))}
      </ShowIf>
    </div>
  );
}
