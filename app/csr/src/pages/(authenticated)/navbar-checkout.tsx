import ZoraIcon from "@/assets/logo/zora.svg";
import { useNavigate } from "react-router-dom";
import styles from "./styles.module.scss";

export default function NavbarCheckout() {
  const navigate = useNavigate();

  return (
    <div className={styles.navbarCheckout}>
      <img onClick={() => navigate("/")} alt="Zora" src={ZoraIcon} />
      <span>|</span>
      <span className={styles.navbarCheckout__title}>Checkout</span>
    </div>
  );
}
