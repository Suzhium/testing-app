import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

import styles from "./ReferEmployer.module.scss";

export function Component() {
  useEffect(() => {
    if (window.hbspt) {
      loadHupspotForm();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://js.hsforms.net/forms/v2.js";
    script.charset = "utf-8";
    script.onload = () => {
      loadHupspotForm();
    };
    document.body.appendChild(script);
  }, []);

  const loadHupspotForm = async () => {
    window.hbspt.forms.create({
      region: "na1",
      portalId: "39769799",
      formId: "17dfc0e7-9b24-4439-aaba-28c211d2362c",
      target: "#hubspot-form",
      onFormSubmit: handleFormSubmit,
    });
  };

  const handleFormSubmit = () => {};
  return (
    <div className={styles.referEmployer}>
      <div className={styles.referEmployer__header}>
        <Link to={"/membership/upgrade"}>
          <ArrowLeft />
        </Link>
        <span>Refer Employer</span>
      </div>
      <div id="hubspot-form" />
    </div>
  );
}
