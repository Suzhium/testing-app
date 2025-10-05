import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import ShowIf from "@/components/show-if";

import styles from "./ProductField.module.scss";

interface ProductFieldProps {
  title: string;
  content: string;
}

export default function ProductField({ title, content }: ProductFieldProps) {
  const [showContent, setShowContent] = useState<boolean>(false);
  const toggleShowContent = () => {
    setShowContent(!showContent);
  };
  return (
    <div className={styles.productField}>
      <div onClick={toggleShowContent} className={styles.productField__accordion}>
        <span className={styles.productField__title}>{title}</span>
        <ShowIf condition={!showContent}>
          <Plus />
        </ShowIf>
        <ShowIf condition={showContent}>
          <Minus />
        </ShowIf>
      </div>

      <ShowIf condition={showContent}>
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
