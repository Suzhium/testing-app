import { useAtom } from "jotai";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

import { shopAtom, tokenAtom } from "@/atoms";
import { cartPopupAtom } from "@/atoms/cart-popup";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import styles from "./CartAddPopup.module.scss";

export default function CartAddPopup() {
  // State
  const [cartPopup, setCartPopup] = useAtom(cartPopupAtom);
  const [shop] = useAtom(shopAtom);
  const [token] = useAtom(tokenAtom);

  // Computed state
  const finalPrice = (cartPopup?.finalPrice ?? 0) / 100.0;
  const originalPrice = (cartPopup?.originalPrice ?? 0) / 100.0;
  const discountPercentage = cartPopup?.discountPercentage ?? 0;
  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);

  // Hooks
  const popupRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Functions
  const closePopup = (e: Event) => {
    if (e.target && cartPopup.showPopup && popupRef.current && !popupRef.current?.contains(e.target as Node)) {
      setCartPopup({ showPopup: false });
    }
  };
  document.addEventListener("mousedown", closePopup);

  const handleNavigate = (route: string) => {
    setCartPopup({ showPopup: false });

    if (route === "/checkout" && token.role === "guest") {
      navigate("/guest/address");
      return;
    }
    navigate(route);
  };

  return (
    <div ref={popupRef} className={styles.cartAddPopup}>
      <svg width="28" height="34" viewBox="0 0 100 100">
        <polygon points="50,0 100,100 0,100" fill="#EDF0F7" stroke="#E4E8F2" />
      </svg>
      <div className={styles.cartAddPopup__content}>
        <span className={styles.cartAddPopup__quantity}>{cartPopup.quantity} item added to cart</span>
        <div className={styles.cartAddPopup__product}>
          <div className={styles.cartAddPopup__image}>
            <img src={cartPopup.imageUrl} alt={cartPopup.title} />
          </div>
          <div className={styles.cartAddPopup__detail}>
            <div className={styles.cartAddPopup__title}>{cartPopup.title}</div>
            <div className={styles.cartAddPopup__pricing}>
              <span className={styles.cartAddPopup__discountedPrice}>
                {currency}
                {formatMoney(finalPrice, shop.shopPolicy)}
              </span>
              <ShowIf condition={discountPercentage > 1e-6}>
                <span className={styles.cartAddPopup__originalPrice}>
                  {currency}
                  {formatMoney(originalPrice, shop.shopPolicy)}
                </span>
              </ShowIf>
            </div>
          </div>
        </div>
        <div className={styles.cartAddPopup__buttons}>
          <button type="button" onClick={() => handleNavigate("/cart")} className={styles.cartAddPopup__viewCartButton}>
            View Cart
          </button>
          <button type="button" onClick={() => handleNavigate("/checkout")} className={styles.cartAddPopup__checkoutButton}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
