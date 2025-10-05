import { X } from "lucide-react";
import { useEffect } from "react";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";

import styles from "./MembershipDialog.module.scss";
import type { MembershipDialogProps } from "./interface";

export default function MembershipDialog({ isOpen, onCloseDialog }: MembershipDialogProps) {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <Modal
      style={{
        overlay: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 3,
        },
        content: {
          width: "368px",
          margin: "12px",
          position: "static",
          borderRadius: "12px",
        },
      }}
      isOpen={isOpen}
    >
      <div className={styles.membershipDialog}>
        <div className={styles.membershipDialog__header}>
          <span>Unlock Access by Upgrading Your Membership</span>
          <X onClick={onCloseDialog} />
        </div>
        <div className={styles.membershipDialog__description}>
          <span>Gain Personalized Expert Support, Self-Guided Learning Modules, and Exclusive Benefits Tailored Just for You.</span>
        </div>
        <div className={styles.membershipDialog__footer}>
          <button type="button" className={styles.membershipDialog__cancel} onClick={onCloseDialog}>
            Maybe Later
          </button>
          <button type="button" onClick={() => navigate("/membership/current")} className={styles.membershipDialog__continue}>
            I'm In!
          </button>
        </div>
      </div>
    </Modal>
  );
}
