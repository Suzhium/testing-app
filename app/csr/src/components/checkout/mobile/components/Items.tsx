import clsx from "clsx";

import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ItemsProps } from "../../interface";
import styles from "./Items.module.scss";

const Items: React.FC<ItemsProps> = (props) => {
  const { products, shop } = props;

  return (
    <div className={styles.items}>
      <span className={styles.items__header}>{products.length} Items</span>
      <div className={styles.items__list}>
        {products.map((product, index) => {
          const finalPrice = product.final_price / 100;
          const originalPrice = product.original_price / 100;

          let currency = "sgd";
          if (shop.shopPolicy) {
            currency = shop.shopPolicy.currency;
          }

          currency = convertISOCurrencyToSymbol(currency);

          return (
            <div
              key={product.id}
              className={clsx(styles.item__product, styles.product, index < products.length - 1 ? styles.product__border_bottom : "")}
            >
              <div className={styles.product__image}>
                <img alt={product.name} src={product.image_url} />
              </div>
              <div className={styles.product__detail}>
                <span className={styles.product__title}>{product.name}</span>
                <div className={styles.product__content}>
                  <div className={styles.product__pricing}>
                    <span className={styles.product__discountedPrice}>
                      {currency}
                      {formatMoney(finalPrice, shop.shopPolicy)}
                    </span>
                    <ShowIf condition={product.discount > 0}>
                      <span className={styles.product__originalPrice}>
                        {currency}
                        {formatMoney(originalPrice, shop.shopPolicy)}
                      </span>
                    </ShowIf>
                  </div>
                  <span className={styles.product__quantity}>x{product.quantity}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Items;
