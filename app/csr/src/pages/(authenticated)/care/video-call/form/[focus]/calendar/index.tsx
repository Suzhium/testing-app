import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";

import forms from "../../forms";

import { ArrowLeft } from "lucide-react";
import styles from "./calendar.module.scss";

export function Component() {
  const breakpoint = useBreakpoint();
  const [meetingUrl, setMeetingUrl] = useState<string>("");
  const { focus } = useParams();
  useEffect(() => {
    setMeetingUrl(forms.find((form) => form.name === focus)?.dataSrc || "");
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
    document.body.appendChild(script);
  }, []);

  return (
    <div className={styles.calendar}>
      <div className={styles.calendar__header}>
        <Link to={`/care/video-call/form/${focus}`}>
          <ArrowLeft />
        </Link>
        <span>{focus}</span>
      </div>
      <iframe
        title={"hubspot"}
        style={{
          width: breakpoint > Breakpoints.sm ? "100%" : "90%",
          height: "100vh",
          marginTop: "30px",
        }}
        src={meetingUrl}
      />
    </div>
  );
}
