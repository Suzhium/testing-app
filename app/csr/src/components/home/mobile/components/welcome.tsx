import clsx from "clsx";
import { useAtom } from "jotai";
import momentTimezone from "moment-timezone";
import type React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdvocateAvatar from "@/assets/home/mobile/Advocate_Avatar.png";
import CareIcon from "@/assets/home/mobile/Care_Icon.png";
import LearnIcon from "@/assets/home/mobile/Learn_Icon.png";
import ShopIcon from "@/assets/home/mobile/Shop_Icon.png";
import { membershipAtom, tokenAtom } from "@/atoms";
import { appointmentFormAtom } from "@/atoms/appointment";
import FreeTrial from "@/components/learn/free-trial/mobile/FreeTrial";
import ShowIf from "@/components/show-if";
import { env } from "@env";

import type { HomeProps } from "../../interface";
import styles from "./welcome.module.scss";

const actions = [
  {
    text: "Navigate",
    icon: CareIcon,
    link: `${env.VITE_SSR_URL}/navigate`,
  },
  {
    text: "Learn",
    icon: LearnIcon,
    link: "/learn",
  },
  {
    text: "Shop",
    icon: ShopIcon,
    link: "/shop",
  },
];

const Welcome: React.FC<HomeProps> = (props) => {
  const { navigate, user } = props;
  const [_membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);
  const [, setAppointmentForm] = useAtom(appointmentFormAtom);

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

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
    // if (membership.membershipName === MembershipName.BASIC || token.role === "guest") {
    //   document.body.style.overflow = "hidden";
    //   setIsModalOpen(true);
    //   return;
    // }

    navigate("/care/video-call/schedule");
  };

  return (
    <div className={styles.welcome}>
      <ShowIf condition={isModalOpen}>
        <div className={styles.welcome__overlay} />
        <FreeTrial
          kind="care"
          title="Get Your First Care Navigator Call on Us - Start Your Free Trial Today"
          onCloseModal={() => setIsModalOpen(false)}
          redirectTo="/care/video-call/schedule"
        />
      </ShowIf>
      <div className={styles.welcome__header}>
        <span className={styles.welcome__title}>
          Welcome <ShowIf condition={token.role === "user"}> back, {user.firstName}!</ShowIf>
        </span>
        <ShowIf condition={token.role === "guest"}>
          <div className={styles.welcome__buttons}>
            <Link to={"/register"} className={styles.welcome__signupButton}>
              Sign Up
            </Link>
            <Link to={"/login"} className={styles.welcome__loginButton}>
              Log In
            </Link>
          </div>
        </ShowIf>
      </div>

      <div className={styles.welcome__actions}>
        {actions.map((action) => (
          <div key={action.text} onClick={() => navigate(action.link)} className={clsx(styles.welcome__action, styles.action)}>
            <img alt={`${action.text} icon`} className={styles.action__icon} src={action.icon} />
            <span className={styles.action__text}>{action.text}</span>
          </div>
        ))}
      </div>
      <div className={clsx(styles.welcome__careAdvocate, styles.careAdvocate)}>
        <img alt="Care Navigator" className={styles.careAdvocate__avatar} src={AdvocateAvatar} />
        <div className={styles.careAdvocate__right}>
          <span className={styles.careAdvocate__text}>Speak to a Care Navigator about your health needs</span>
          <div className={styles.careAdvocate__buttons}>
            {/* NOT IMPLEMENTED YET */}
            {/* <span onClick={() => navigate('/chat')}>Chat</span> */}
            <span onClick={handleVideoCall}>Video Call</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
