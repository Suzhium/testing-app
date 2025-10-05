import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import forms from "../forms";

import { ArrowLeft } from "lucide-react";
import styles from "./forms.module.scss";

interface createParams {
  region: string;
  portalId: string;
  formId: string;
  target: string;
  onFormSubmit: () => void;
}
declare global {
  interface Window {
    hbspt: {
      forms: {
        create: (params: createParams) => void;
      };
    };
  }
}
export function Component() {
  const { focus } = useParams();
  const navigate = useNavigate();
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
      formId: String(forms.find((form) => form.name === focus)?.id),
      target: "#hubspot-form",
      onFormSubmit: handleFormSubmit,
    });
  };

  const handleFormSubmit = () => {
    navigate(`/care/video-call/form/${focus}/calendar`);
  };
  return (
    <div className={styles.form}>
      <div className={styles.form__header}>
        <Link to={"/care/video-call"}>
          <ArrowLeft />
        </Link>
        <span className={styles.form__title}>{focus}</span>
      </div>
      <div id="hubspot-form" />
    </div>
  );
}
