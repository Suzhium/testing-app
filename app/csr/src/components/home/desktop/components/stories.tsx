import StoryArishta from "@/assets/home/stories/Story_Arishta.png";
import StoryLindsay from "@/assets/home/stories/Story_Lindsay.png";
import StorySiew from "@/assets/home/stories/Story_Siew.png";

import type { HomeProps } from "../../interface";
import styles from "./stories.module.scss";

const stories = [
  {
    tag: "Navigate",
    text: "“Menopausal hot flashes were affecting my work and self-esteem, but with Zora Health’s personalised support, I learned how to manage my symptoms effectively. My productivity at work improved significantly.”",
    name: "Aristha, 51",
    img: StoryArishta,
  },
  {
    tag: "Learn",
    text: "“Trying to conceive with a heavy workload took a toll on us. Thanks to Zora Health’s learning module, we had easy step-by-step guidance. Now, we are more hopeful and confident in our path to starting a family.”",
    name: "Siew Ting & Daniel, 34 & 42",
    img: StorySiew,
  },
  {
    tag: "Shop",
    text: '"Finding reliable products and services was always a challenge for someone with specific health needs. With Zora Health’s marketplace, every product and service is sourced from trusted brands and vendors."',
    name: "Lindsay, 36",
    img: StoryLindsay,
  },
];

const Stories: React.FC<HomeProps> = (_props) => {
  return (
    <div className={styles.stories}>
      <span className={styles.stories__title}> How We Can Help </span>
      <div className={styles.stories__cards}>
        {stories.map((story) => (
          <div key={story.name} className={styles.card}>
            <img alt={`${story.name}`} className={styles.card__image} src={story.img} />
            <div className={styles.card__content}>
              <div className={styles.card__tag}>{story.tag}</div>
              <span className={styles.card__text}>{story.text}</span>
              <span className={styles.card__name}>{story.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;
