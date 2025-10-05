import { ChevronRight } from "lucide-react";

import MapIcon from "@/assets/checkout/map_point.svg";

import styles from "./Address.module.scss";

export default function Address() {
  return (
    <div className={styles.address}>
      <span className={styles.address__header}>Delivery Address</span>
      <div className={styles.address__container}>
        <img src={MapIcon} alt="map" />
        <div className={styles.address__details}>
          <div className={styles.address__recipient}>
            <span className={styles.address__name}>Joko Widodo</span>
            <span className={styles.address__postcode}>57138</span>
          </div>
          <span className={styles.address__street}>Jl. Kutai Utara No.6, Sumber, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57138</span>
        </div>
        <ChevronRight className={styles.address__chevron} />
      </div>
    </div>
  );
}
