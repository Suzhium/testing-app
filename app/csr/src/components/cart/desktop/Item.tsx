import NumberFlow from "@number-flow/react";
import clsx from "clsx";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ItemProps } from "../interface";
import styles from "./Item.module.scss";

const Item: React.FC<ItemProps> = (props) => {
  const { item, isLast, handleDeleteFromCart, handleAddToCart, shop } = props;

  // State
  const [quantity, setQuantity] = useState<number>(item.quantity);

  // Computed State
  const finalPrice = item.final_price / 100.0;
  const originalPrice = item.original_price / 100.0;
  const discountPercentage = 100.0 * (1 - item.final_price / item.original_price);

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);

  // Functions
  const handleSetQuantity = (value: number) => {
    setQuantity(value);

    handleAddToCart(item, item.price_id, value, Date.now());
  };

  return (
    <div className={clsx(styles.item, !isLast && styles.item__item_bottom_border)}>
      <div className={styles.item__image}>
        <img alt={item.name} src={item.image_url} />
      </div>
      <div className={styles.item__detail}>
        <span className={styles.item__title}>{item.name}</span>
        <div className={styles.item__actions}>
          <div className={styles.item__quantity}>
            <Minus onClick={() => (quantity > 1 ? handleSetQuantity(quantity - 1) : null)} />
            <NumberFlow value={quantity} />
            <Plus onClick={() => handleSetQuantity(quantity + 1)} />
          </div>
          <button type="button" className={styles.item__delete} onClick={() => handleDeleteFromCart([item])}>
            <Trash2 />
          </button>
        </div>
      </div>
      <div className={styles.item__price}>
        <span className={styles.item__discountedPrice}>
          {currency}
          {formatMoney(finalPrice, shop.shopPolicy)}
        </span>
        <ShowIf condition={discountPercentage > 1e-6}>
          <span className={styles.item__originalPrice}>
            {currency}
            {formatMoney(originalPrice, shop.shopPolicy)}
          </span>
        </ShowIf>
      </div>
    </div>
  );
};

export default Item;
