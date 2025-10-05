import clsx from "clsx";
import { useAtom } from "jotai";
import momentTimezone from "moment-timezone";
import { type FC, useState } from "react";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";

import { membershipAtom, tokenAtom } from "@/atoms";
import { appointmentFormAtom } from "@/atoms/appointment";
import FreeTrial from "@/components/learn/free-trial/desktop/FreeTrial";
import { MembershipName } from "@/types";

import { Icons } from "./components";
import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentDesktop: FC<ContentProps> = (_props) => {
  // State
  const [token] = useAtom(tokenAtom);
  const [, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [membership] = useAtom(membershipAtom);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Hooks
  const navigate = useNavigate();

  // Functions
  const handleVideoCall = () => {
    setAppointmentForm((prev) => ({
      ...prev,
      additional_information: "",
      dob: "",
      email: "",
      end_date_time: "",
      focus_area: "",
      gender: "",
      name: "",
      price: 0,
      start_date_time: "",
      timezone: momentTimezone.tz.guess(),
      selected_date: "",
      appointment_id: "",
    }));
    if (membership.membershipName === MembershipName.BASIC || token.role === "guest") {
      setIsModalOpen(true);
      return;
    }

    navigate("/care/video-call/schedule");
  };

  return (
    <div className={styles.desktop__care_container}>
      <Modal
        style={{
          overlay: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          },
          content: {
            position: "static",
            width: "420px",
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "32px",
            borderRadius: "8px",
          },
        }}
        className={clsx(styles.learnDetail__modal, styles.modal)}
        isOpen={isModalOpen}
        ariaHideApp={false}
      >
        <FreeTrial
          kind="care"
          title="Get Your First Care Navigator Call on Us - Start Your Free Trial Today"
          onCloseModal={() => setIsModalOpen(false)}
          redirectTo="/care/video-call/schedule"
        />
      </Modal>
      <div className={styles.desktop__care_background}>
        <div className={styles.desktop__care_background_band} />
        <img className={styles.desktop__care_background_image} src="/assets/care-advocate.png" alt="care-advocate" />
        <div className={styles.desktop__care_advocate_card}>
          <div className={styles.desktop__title}>
            Meet Your <span className={styles.desktop__care_advocate_name}>Care Navigator</span>
          </div>

          <div className={styles.space_mt_10} />
          <div className={styles.desktop__help_title}>How We Can Help</div>

          <div className={styles.space_mt_4} />
          <div className={styles.desktop__help_list}>
            <div className={styles.desktop__help_item_container}>
              <Icons.DetailedInfo className={styles.desktop__help_icon} />

              <div className={styles.desktop__help_detail}>Personalised guidance for every stage of your health journey</div>
            </div>
            <div className={styles.desktop__help_item_container}>
              <Icons.RealTime className={styles.desktop__help_icon} />

              <div className={styles.desktop__help_detail}>Support from arranging consultations to exploring treatments</div>
            </div>
            <div className={styles.desktop__help_item_container}>
              <Icons.Empathetic className={styles.desktop__help_icon} />

              <div className={styles.desktop__help_detail}>Access to 128+ trusted providers in 16 countries globally</div>
            </div>
          </div>

          <div className={styles.space_mt_10} />
          <div className={styles.desktop__care_buttons}>
            <button onClick={handleVideoCall} type="button" className={styles.desktop__care_video_call_button}>
              <Icons.ScheduleVideoCall className={styles.desktop__care_video_call_icon} />
              <span className={styles.desktop__care_video_call_text}>Schedule Video Call</span>
            </button>
            {/* FEATURE NOT YET USED */}
            {/* <button type="button" className={styles.desktop__care_chat_button} onClick={goToChatPage}>
              <Icons.CareChat className={styles.desktop__care_chat_icon} />
              <span className={styles.desktop__care_chat_text}>Online Chat</span>
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDesktop;
