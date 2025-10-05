import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AddressModal from "@/components/account/mobile/section/address/AddressModal";

import styles from "./GuestAddress.module.scss";

export default function GuestAddressMobile() {
  const navigate = useNavigate();
  return (
    <div className={styles.guestAddress}>
      <AddressModal
        state="GUEST"
        onCloseModal={() => {}}
        customHeader={
          <div className={styles.guestAddress__header}>
            <ArrowLeft onClick={() => navigate(-1)} />
            <span>Checkout</span>
          </div>
        }
      />
    </div>
  );
}
