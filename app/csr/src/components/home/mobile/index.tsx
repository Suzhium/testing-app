import type React from "react";

import type { HomeProps } from "../interface";
import Learn from "./components/learn";
import Shop from "./components/shop";
import Welcome from "./components/welcome";

const HomeMobile: React.FC<HomeProps> = (props) => {
  return (
    <div>
      <Welcome {...props} />
      <Learn {...props} />
      <Shop {...props} />
    </div>
  );
};

export default HomeMobile;
