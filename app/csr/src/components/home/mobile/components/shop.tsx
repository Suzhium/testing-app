import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import type React from "react";

import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { HomeProps } from "../../interface";
import styles from "./shop.module.scss";

const Shop: React.FC<HomeProps> = (props) => {
  const { navigate, shop } = props;

  return (
    <div className={styles.shop}>
      <div className={styles.shop__title}>
        <span>Shop Popular Items</span>
        <ChevronRight onClick={() => navigate("/shop")} />
      </div>
      <div className={styles.shop__items}>
        <div className={styles.space_ml_1} />
        {shop.productList.map((product) => {
          let finalPrice = 0;
          let currency = "sgd";
          if (shop.shopPolicy) {
            currency = shop.shopPolicy.currency;
          }

          if (product.prices.length > 0) {
            finalPrice = (product.prices[0]?.final_price ?? 0) / 100.0;
          }

          currency = convertISOCurrencyToSymbol(currency);

          return (
            <div
              key={product.id}
              className={clsx(styles.shop__product, styles.product)}
              onClick={() => navigate(`/shop/${product.id}`, { state: { product } })}
            >
              <div className={styles.product__container}>
                <span className={styles.product__title}>{product.name}</span>
                <span className={styles.product__price}>
                  {currency}
                  {formatMoney(finalPrice, shop.shopPolicy)}
                </span>
                <img alt={`${product.name} thumbnail`} className={styles.product__image} src={product.image_url} />
              </div>
            </div>
          );
        })}
        <div className={styles.space_ml_1} />
      </div>
      <div className={styles.space_mt_32} />
    </div>
  );
};

export default Shop;
