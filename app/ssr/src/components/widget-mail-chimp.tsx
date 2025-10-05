"use client";
import { useEffect } from "react";

type WidgetMailChimpProps = {
  widgetId: string; // Unique target ID for the MailChimp widget
};

const WidgetMailChimp: React.FC<WidgetMailChimpProps> = ({ widgetId }) => {
  useEffect(() => {
    const script = document.createElement("script");
    //script.id = 'mcjs';
    script.id = widgetId;
    script.innerHTML = `
      // mail-chimp widget script code
      !function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/f7b52273e36efee4edb738c5c/77f7b822e300543e61c7e8b33.js");
    `;
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector(`script[id="${widgetId}"]`);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [widgetId]);

  return <div id={`${widgetId}-container`} />; // Rendering the widget in the unique container
};

export default WidgetMailChimp;
