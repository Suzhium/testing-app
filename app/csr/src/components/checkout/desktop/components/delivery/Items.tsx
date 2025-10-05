import clsx from "clsx";

import type { ItemsProps } from "@/components/checkout/interface";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import styles from "./Items.module.scss";

export default function Items({ products, shop }: ItemsProps) {
  return (
    <div className={styles.items}>
      <span className={styles.items__header}>{(products || []).reduce((acc, item) => acc + item.quantity, 0)} Items</span>
      <div className={styles.items__container}>
        {products.map((product, index) => {
          const finalPrice = product.final_price / 100;
          const originalPrice = product.original_price / 100;

          let currency = "sgd";
          if (shop.shopPolicy) {
            currency = shop.shopPolicy.currency;
          }

          currency = convertISOCurrencyToSymbol(currency);

          return (
            <div key={product.name} className={clsx(styles.items__item, styles.item, index !== products.length - 1 && styles.item__bordered)}>
              <div className={styles.item__image}>
                <img src={product.image_url} alt={product.name} />
              </div>
              <div className={styles.item__detail}>
                <span className={styles.item__title}>{product.name}</span>
                <span className={styles.item__quantity}>x{product.quantity}</span>
              </div>
              <div className={styles.item__pricing}>
                <span className={styles.item__discountedPrice}>
                  {currency}
                  {formatMoney(finalPrice, shop.shopPolicy)}
                </span>
                <ShowIf condition={product.discount > 0}>
                  <span className={styles.item__originalPrice}>
                    {currency}
                    {formatMoney(originalPrice, shop.shopPolicy)}
                  </span>
                </ShowIf>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
