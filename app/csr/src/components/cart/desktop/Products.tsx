import ProgressBar from "@ramonak/react-progress-bar";
import clsx from "clsx";

import FreeShippingIcon from "@/assets/cart/free_shipping.svg";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { CartProps } from "../interface";
import Item from "./Item";
import styles from "./Products.module.scss";

export function ProductHeader({ totalItems, handleClearCart }: CartProps) {
  return (
    <div className={styles.products__header}>
      <span className={styles.products__items}>{totalItems} items</span>
      <button type="button" className={styles.products__clear} onClick={handleClearCart}>
        Clear all
      </button>
    </div>
  );
}

export function Products({ products, totalPrice, handleAddToCart, handleDeleteFromCart, shop }: CartProps) {
  const totalPriceUnit = totalPrice / 100.0;
  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);
  const minFreeShipping = (shop.shopPolicy?.free_shipping_threshold_cents || 0) / 100;

  return (
    <div className={styles.products}>
      <span className={styles.products__title}>Products</span>
      <div className={clsx(styles.products__freeShipping, styles.freeShipping)}>
        <span className={styles.freeShipping__description}>
          <ShowIf condition={totalPriceUnit < minFreeShipping}>
            Add {currency}
            {formatMoney(minFreeShipping - totalPriceUnit, shop.shopPolicy)} worth of products to unlock FREE shipping!
          </ShowIf>
          <ShowIf condition={totalPriceUnit >= minFreeShipping}>
            <img alt="free shipping" src={FreeShippingIcon} />
            <span>You've unlocked free shipping!</span>
          </ShowIf>
        </span>
        <ProgressBar completed={(totalPriceUnit / minFreeShipping) * 100} height="4px" isLabelVisible={false} bgColor={"#fe5d33"} />
        <ShowIf condition={totalPriceUnit < minFreeShipping}>
          <div className={styles.freeShipping__price}>
            <span>
              {currency}
              {formatMoney(totalPriceUnit, shop.shopPolicy)}
            </span>
            <span>
              {currency}
              {formatMoney(minFreeShipping, shop.shopPolicy)}
            </span>
          </div>
        </ShowIf>
      </div>
      <div>
        {products.map((product, index) => {
          const isLast = index === products.length - 1;
          return (
            <Item
              key={product.id}
              item={product}
              isLast={isLast}
              handleAddToCart={handleAddToCart}
              handleDeleteFromCart={handleDeleteFromCart}
              shop={shop}
            />
          );
        })}
      </div>
    </div>
  );
}
