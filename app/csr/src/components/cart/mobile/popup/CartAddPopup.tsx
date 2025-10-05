import { useRef } from "react";

import type { IProduct } from "@/models";

import styles from "./CartAddPopup.module.scss";

interface CardAddPopupProps {
  quantity: number;
  product: IProduct | null;
  onClosePopup: () => void;
}

export default function CartAddPopup({ quantity, product, onClosePopup }: CardAddPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const closePopup = (e: Event) => {
    if (e.target && popupRef.current && !popupRef.current?.contains(e.target as Node)) {
      onClosePopup();
    }
  };
  document.addEventListener("mousedown", closePopup);

  return (
    <div ref={popupRef} className={styles.cartAddPopup}>
      <svg width="28" height="34" viewBox="0 0 100 100">
        <polygon points="50,0 100,100 0,100" fill="#EDF0F7" stroke="#E4E8F2" />
      </svg>
      <div className={styles.cartAddPopup__content}>
        <span className={styles.cartAddPopup__header}>{quantity} Item(s) added to cart</span>
        <div className={styles.cartAddPopup__detail}>
          <div className={styles.cartAddPopup__image}>
            <img alt={product?.name} src={product?.image_url} />
          </div>
          <span className={styles.cartAddPopup__title}>{product?.name}</span>
        </div>
      </div>
    </div>
  );
}
