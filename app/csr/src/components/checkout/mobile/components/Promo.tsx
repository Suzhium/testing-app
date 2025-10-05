import { isBoolean } from "lodash-es";

import ShowIf from "@/components/show-if";

import type { CheckoutProps } from "../../interface";
import styles from "./Promo.module.scss";

const Promo: React.FC<CheckoutProps> = (props) => {
  const { promoCode, onChangePromoCode, isPromoCodeValid, onApplyCode } = props;

  return (
    <div className={styles.promo}>
      <span className={styles.promo__title}>Have a promo code?</span>
      <div className={styles.promo__form}>
        <input value={promoCode} onChange={onChangePromoCode} placeholder="Enter Promo Code" />
        <button type="button" disabled={isBoolean(isPromoCodeValid) && isPromoCodeValid === true} onClick={onApplyCode}>
          Apply
        </button>
      </div>
      <ShowIf condition={isBoolean(isPromoCodeValid) && isPromoCodeValid === true}>
        <div className={styles.promo__message}>Promo code "{promoCode}" applied.</div>
      </ShowIf>

      <ShowIf condition={isBoolean(isPromoCodeValid) && isPromoCodeValid === false}>
        <div className={styles.promo__error}>Promo code "{promoCode}" is invalid.</div>
      </ShowIf>
    </div>
  );
};

export default Promo;
