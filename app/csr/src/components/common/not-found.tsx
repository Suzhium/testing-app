import { m } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { buttonVariants } from "@/components/common/button";
import { cn } from "@/lib/utils";

import styles from "./not-found.module.scss";

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <m.h1
        className={styles.header}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ color: "orange" }}
      >
        404
      </m.h1>
      <m.h2 className={styles.subheader} initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
        🫣 UH OH! You're lost.
      </m.h2>
      <m.p className={styles.text} initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
        The page you are looking for does not exist. How you got here is a mystery. But you can click the button below to go back to where you came
        from.
      </m.p>
      <div className={styles.button_container}>
        <m.button
          className={cn(styles.button, buttonVariants({ variant: "filled" }))}
          onClick={() => navigate(-1)}
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 1000 }}
        >
          Go Back
        </m.button>
      </div>
    </div>
  );
};
