import NumberFlow from "@number-flow/react";
import clsx from "clsx";
import { Minus, Plus, X } from "lucide-react";
import { useRef, useState } from "react";

import type { IShopAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import type { IProduct } from "@/models";

import styles from "./CartSheet.module.scss";

interface CartSheetProps {
  product: IProduct | null;
  shop: IShopAtom;
  onCloseSheet: () => void;
  onAddToCart: (product: IProduct | null, priceId: string, quantity: number) => void;
}

export default function CartSheet({ product, onCloseSheet, onAddToCart, shop }: CartSheetProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Computed State
  let finalPrice = 0;
  let originalPrice = 0;
  let discountPercentage = 0;
  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  if ((product?.prices || []).length > 0) {
    finalPrice = (product?.prices[0]?.final_price ?? 0) / 100.0;
    originalPrice = (product?.prices[0]?.original_price ?? 0) / 100.0;
    discountPercentage = product?.prices[0]?.discount_percentage ?? 0;
  }

  const closeSheet = (e: Event) => {
    if (e.target && sheetRef.current && !sheetRef.current?.contains(e.target as Node)) {
      onCloseSheet();
    }
  };
  document.addEventListener("mousedown", closeSheet);

  currency = convertISOCurrencyToSymbol(currency);

  return (
    <div ref={sheetRef} className={styles.cartSheet}>
      <div className={styles.cartSheet__header}>
        <X onClick={onCloseSheet} />
      </div>
      <div className={styles.cartSheet__product}>
        <div className={styles.cartSheet__image}>
          <img src={product?.image_url} alt={product?.name} />
        </div>
        <div className={styles.cartSheet__detail}>
          <span className={styles.cartSheet__title}>{product?.name}</span>
          <span className={styles.cartSheet__price}>
            {currency}
            {formatMoney(finalPrice, shop.shopPolicy)}
          </span>
          <ShowIf condition={discountPercentage > 1e-6}>
            <div className={styles.cartSheet__discountContainer}>
              <span className={styles.cartSheet__originalPrice}>
                {currency}
                {formatMoney(originalPrice, shop.shopPolicy)}
              </span>
              <span className={styles.cartSheet__discount}>-{discountPercentage}%</span>
            </div>
          </ShowIf>
        </div>
      </div>
      <div className={styles.cartSheet__footer}>
        <div className={clsx(styles.cartSheet__quantity, styles.quantity)}>
          <span className={styles.quantity__text}>
            Quantity {!!product?.quantity && <span className={styles.quantity__current}> ({product?.quantity} in cart)</span>}
          </span>
          <div>
            <div className={styles.quantity__input}>
              <Minus onClick={() => (quantity > 1 ? setQuantity(quantity - 1) : null)} />
              <NumberFlow value={quantity} />
              <Plus onClick={() => setQuantity(quantity + 1)} />
            </div>
          </div>
        </div>
        <button type="button" onClick={() => onAddToCart(product, product?.prices[0]?.id ?? "", quantity)} className={styles.cartSheet__button}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
