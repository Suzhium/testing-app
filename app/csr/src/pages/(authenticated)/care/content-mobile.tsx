import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import momentTimezone from "moment-timezone";
import { type FC, useState } from "react";
import { useNavigate } from "react-router-dom";

import { membershipAtom, tokenAtom } from "@/atoms";
import { appointmentFormAtom } from "@/atoms/appointment";
import FreeTrial from "@/components/learn/free-trial/mobile/FreeTrial";
import ShowIf from "@/components/show-if";
import { MembershipName } from "@/types";

import { PATH_HOME } from "@/constants";
import { Icons } from "./components";
import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = () => {
  // State
  const [membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);
  const [, setAppointmentForm] = useAtom(appointmentFormAtom);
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
    <div className={styles.mobile__care_container}>
      <ShowIf condition={isModalOpen}>
        <div className={styles.mobile__care__overlay} />
        <FreeTrial
          kind="care"
          title="Get Your First Care Navigator Call on Us - Start Your Free Trial Today"
          onCloseModal={() => setIsModalOpen(false)}
          redirectTo="/care/video-call/schedule"
        />
      </ShowIf>
      <div className={styles.mobile__care_background}>
        <div className={styles.mobile__care_background_band} />
        <div className={styles.mobile__care_background_image_container}>
          <img className={styles.mobile__care_background_image} src="/assets/care-advocate.png" alt="care-advocate" />
        </div>
        <button onClick={() => navigate(PATH_HOME)} type="button" className={styles.mobile__back_button}>
          <ArrowLeft className={styles.mobile__back_button_icon} />
        </button>
        <div className={styles.mobile__care_advocate_card}>
          <div className={styles.mobile__title}>
            Meet Your <span className={styles.mobile__care_advocate_name}>Care Navigator</span>
          </div>

          <div className={styles.space_mt_10} />
          <div className={styles.mobile__help_title}>How We Can Help</div>

          <div className={styles.space_mt_4} />
          <div className={styles.mobile__help_list}>
            <div className={styles.mobile__help_item_container}>
              <Icons.DetailedInfo className={styles.mobile__help_icon} />

              <div className={styles.mobile__help_detail}>Personalised guidance for every stage of your health journey</div>
            </div>
            <div className={styles.mobile__help_item_container}>
              <Icons.RealTime className={styles.mobile__help_icon} />

              <div className={styles.mobile__help_detail}>Support from arranging consultations to exploring treatments</div>
            </div>
            <div className={styles.mobile__help_item_container}>
              <Icons.Empathetic className={styles.mobile__help_icon} />

              <div className={styles.mobile__help_detail}>Access to 128+ trusted providers in 16 countries globally</div>
            </div>
          </div>

          <div className={styles.space_mt_10} />
          <div className={styles.mobile__care_buttons}>
            <button onClick={handleVideoCall} type="button" className={styles.mobile__care_video_call_button}>
              <Icons.ScheduleVideoCall className={styles.mobile__care_video_call_icon} />
              <span className={styles.mobile__care_video_call_text}>Schedule Video Call</span>
            </button>
            {/* Feature not yet used */}
            {/* <button type="button" className={styles.mobile__care_chat_button} onClick={goToChatPage}>
              <Icons.CareChat className={styles.mobile__care_chat_icon} />
              <span className={styles.mobile__care_chat_text}>Online Chat</span>
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentMobile;
