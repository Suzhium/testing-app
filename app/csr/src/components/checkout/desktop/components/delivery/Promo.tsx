import { isBoolean } from "lodash-es";

import type { CheckoutProps } from "@/components/checkout/interface";
import ShowIf from "@/components/show-if";

import styles from "./Promo.module.scss";

const Promo: React.FC<CheckoutProps> = (props) => {
  const { promoCode, onChangePromoCode, isPromoCodeValid, onApplyCode } = props;

  return (
    <div className={styles.promo}>
      <span className={styles.promo__title}>Have a Promo Code?</span>
      <div className={styles.promo__form}>
        <input className={styles.promo__input} value={promoCode} onChange={onChangePromoCode} placeholder="Enter Promo Code" />
        <button
          type="button"
          disabled={isBoolean(isPromoCodeValid) && isPromoCodeValid === true}
          onClick={onApplyCode}
          className={styles.promo__button}
        >
          Apply Code
        </button>
      </div>
      <ShowIf condition={isBoolean(isPromoCodeValid) && isPromoCodeValid === true}>
        <span className={styles.promo__message}>Promo code "{promoCode}" applied.</span>
      </ShowIf>

      <ShowIf condition={isBoolean(isPromoCodeValid) && isPromoCodeValid === false}>
        <span className={styles.promo__error}>Promo code "{promoCode}" is invalid.</span>
      </ShowIf>
    </div>
  );
};

export default Promo;
