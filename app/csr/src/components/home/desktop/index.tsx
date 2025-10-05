import type React from "react";

import type { HomeProps } from "../interface";

import Care from "./components/care";
import Learn from "./components/learn";
import Shop from "./components/shop";
import Slider from "./components/slider";
import Stories from "./components/stories";
import styles from "./styles.module.scss";

const HomeDesktop: React.FC<HomeProps> = (props) => {
  return (
    <div className={styles.container}>
      <Slider {...props} />
      <Learn {...props} />
      <Care {...props} />
      <Stories {...props} />
      <Shop {...props} />
    </div>
  );
};

export default HomeDesktop;
