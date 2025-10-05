import { THighlightItem, WHY_ZORA } from "@/app/(home-highlight)/constants";
import HideVisually from "@/components/hide-visually";
import type { FC } from "react";

type SeoProps = {
  highlight: THighlightItem;
};

const Seo: FC<SeoProps> = ({ highlight }) => {
  return (
    <HideVisually>
      <h1>{highlight.title}</h1>
      {highlight.description}
      <section>
        <h2>{highlight.learn.title}</h2>
        {highlight.learn.description}
      </section>
      <section>
        <h2>{highlight.navigate.title}</h2>
        {highlight.navigate.description}
      </section>
      <section>
        <h2>{highlight.test.title}</h2>
        {highlight.test.description}

        <ul>
          {highlight.test.tests.map((test) => (
            <li key={test.name}>
              <strong>{test.name}</strong>
              <p>{test.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Why Zora</h2>
        <ul>
          {WHY_ZORA.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </HideVisually>
  );
};

export default Seo;
