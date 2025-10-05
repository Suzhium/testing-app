import ProgressBar from "@ramonak/react-progress-bar";
import clsx from "clsx";

import FreeShippingIcon from "@/assets/cart/free_shipping.svg";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { CartProps } from "../interface";
import Item from "./Item";
import styles from "./Products.module.scss";

const Products: React.FC<CartProps> = (props) => {
  const { totalPrice, products, handleAddToCart, handleDeleteFromCart, shop } = props;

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
        <div className={styles.freeShipping__description}>
          <ShowIf condition={totalPriceUnit < minFreeShipping}>
            <span>
              Add {currency}
              {formatMoney(minFreeShipping - totalPriceUnit, shop.shopPolicy)} worth of products to unlock FREE shipping!
            </span>
          </ShowIf>
          <ShowIf condition={totalPriceUnit >= minFreeShipping}>
            <img alt="free shipping" src={FreeShippingIcon} />
            <span>You've unlocked free shipping!</span>
          </ShowIf>
        </div>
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
};

export default Products;
