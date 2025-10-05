import { useEffect } from "react";

type FormHubSpotProps = {
  formId: string;
  portalId: string;
  targetId: string; // Unique target ID for the form
};

const FormHubSpot: React.FC<FormHubSpotProps> = ({ formId, portalId, targetId }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.hsforms.net/forms/v2.js";
    script.async = true;
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId,
          formId,
          target: `#${targetId}`, // Use the unique target ID
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector(`script[src="https://js.hsforms.net/forms/v2.js"]`);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [formId, portalId, targetId]);

  return <div id={targetId} />; // Render the form in the unique container
};

export default FormHubSpot;
