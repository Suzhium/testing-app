import type React from "react";
import { useRef } from "react";
import Slider from "react-slick";

import NextArrow from "@/assets/slider/nextButton.svg";
import PrevArrow from "@/assets/slider/previousButton.svg";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { HomeProps } from "../../interface";
import styles from "./shop.module.scss";

const Shop: React.FC<HomeProps> = (props) => {
  const { shop, navigate } = props;

  const slider = useRef<Slider>(null);

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }
  currency = convertISOCurrencyToSymbol(currency);

  return (
    <div className={styles.shop}>
      <span className={styles.shop__title}>Shop</span>
      <div className={styles.shop__header}>
        <span className={styles.shop__description}>Shop Our Bestsellers</span>
        <div className={styles.shop__buttons}>
          <img alt="previous arrow" src={PrevArrow} onClick={() => slider?.current?.slickPrev()} />
          <img alt="next arrow" src={NextArrow} onClick={() => slider?.current?.slickNext()} />
        </div>
      </div>
      <div className={styles.shop__slide}>
        <Slider ref={slider} slidesToShow={4} slidesToScroll={1} variableWidth>
          {shop.productList.map((product) => {
            const finalPrice = (product.prices[0]?.final_price ?? 0) / 100.0;

            return (
              <div key={product.id} className={styles.slide} onClick={() => navigate(`/shop/${product.id}`, { state: { product } })}>
                <span className={styles.slide__title}>{product.name}</span>
                <span className={styles.slide__price}>
                  {currency}
                  {formatMoney(finalPrice, shop.shopPolicy)}
                </span>
                <img alt={`${product.name} thumbnail`} className={styles.slide__image} src={product.image_url} />
              </div>
            );
          })}
        </Slider>
      </div>
      <button type="submit" className={styles.shop__viewButton} onClick={() => navigate("/shop")}>
        View All
      </button>
    </div>
  );
};

export default Shop;
