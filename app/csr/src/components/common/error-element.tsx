import { BugIcon, CopyIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { useCopyToClipboard } from "usehooks-ts";

import ShowIf from "../show-if";
import { Button } from "./button";
import styles from "./error-element.module.scss";

interface ErrorElementProps {
  error?: Error;
}

export function ErrorElement({ error }: ErrorElementProps) {
  // State
  const automaticRetryCount = localStorage.getItem("automatic-retry-counter");
  const [show, setShow] = useState(false);

  // Hooks
  const [, copy] = useCopyToClipboard();
  const { pathname } = useLocation();

  const handleCopy = (text: string) => {
    copy(text)
      .then(() => {
        toast.success("Email copied to clipboard");
      })
      .catch((error) => {
        console.error("Failed to copy!", error);
      });
  };

  const handleReload = () => {
    window.location.reload();
  };

  const handleGoBackHome = () => {
    localStorage.setItem("automatic-retry-counter", "0");
    window.location.replace("/");
  };

  useEffect(() => {
    if (error) {
      console.error("Error passed to ErrorElement:", error);
    }

    let count = 0;
    if (automaticRetryCount) {
      count = Number.parseInt(automaticRetryCount);
    }

    localStorage.setItem("automatic-retry-counter", (count + 1).toString());

    if (count < 3 && !pathname.includes("oops")) return handleReload();
    if (count < 3 && !!pathname.includes("oops")) return handleGoBackHome();
    setShow(true);
  }, [error]);

  return (
    <ShowIf condition={show}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.header__text}>
            <BugIcon size={48} className={styles.header__icon} />
            <span>Whoops-a-daisy!</span>
          </h2>
        </div>
        <h3 className={styles.header__subtext}>Sorry, we've got an unexpected error</h3>

        <p className={styles.message}>We have a temporary problem, click the button below to try reloading the app or another solution?</p>
        <div className={styles.action_container}>
          <ShowIf condition={!pathname.includes("oops")}>
            <Button size="lg" className={styles.button} onClick={handleReload}>
              Reload
            </Button>
          </ShowIf>
          <Button size="lg" variant="outlined" className={styles.button} onClick={handleGoBackHome}>
            Go back to home
          </Button>
        </div>
        <p className={styles.footer}>
          <span>Still having this issue? Please give feedback to </span>
          <span className={styles.email_container} />
          <span className={styles.email} onClick={() => handleCopy("hello@zorahealth.co")}>
            hello@zorahealth.co
          </span>

          <CopyIcon className={styles.email__icon} onClick={() => handleCopy("hello@zorahealth.co")} />
        </p>
        <div className="grow" />
      </div>
    </ShowIf>
  );
}
