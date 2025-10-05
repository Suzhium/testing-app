import clsx from "clsx";

import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ProductRecommendationProps } from "../../interface";
import styles from "./ProductRecommendation.module.scss";

export default function ProductRecommendation({ title, products, navigate, shop }: ProductRecommendationProps) {
  return (
    <>
      <ShowIf condition={products.length === 0}>
        <div className={styles.space_my_40} />
      </ShowIf>
      <ShowIf condition={products.length > 0}>
        <div className={styles.productRecommendation}>
          <div className={styles.productRecommendation__title}>{title}</div>
          <div className={styles.productRecommendation__products}>
            <div className={styles.space_ml_1} />
            {products.map((product) => {
              let finalPrice = 0;
              let originalPrice = 0;
              let discountPercentage = 0;
              let currency = "sgd";
              if (shop.shopPolicy) {
                currency = shop.shopPolicy.currency;
              }

              if (product.prices.length > 0) {
                finalPrice = (product.prices[0]?.final_price ?? 0) / 100.0;
                originalPrice = (product.prices[0]?.original_price ?? 0) / 100.0;
                discountPercentage = product.prices[0]?.discount_percentage ?? 0;
              }

              currency = convertISOCurrencyToSymbol(currency);

              return (
                <div key={product.name} className={clsx(styles.productRecommendation__product, styles.product)}>
                  <button
                    type="button"
                    className={styles.product__image}
                    onClick={() => {
                      // Force full navigation to trigger component remount
                      navigate(`/shop/${product.id}`, {
                        state: { product, timestamp: Date.now() },
                        replace: true,
                        flushSync: true,
                      });
                    }}
                  >
                    <img src={product.image_url} alt={product.name} />
                  </button>
                  <span className={styles.product__title}>{product.name}</span>
                  <span className={styles.product__discountedPrice}>
                    {currency}
                    {formatMoney(finalPrice, shop.shopPolicy)}
                  </span>
                  <ShowIf condition={discountPercentage > 1e-6}>
                    <div className={styles.product__discountSection}>
                      <span className={styles.product__originalPrice}>
                        {currency}
                        {formatMoney(originalPrice, shop.shopPolicy)}
                      </span>
                      <span className={styles.product__discount}>-{discountPercentage}%</span>
                    </div>
                  </ShowIf>
                </div>
              );
            })}
            <div className={styles.space_mr_1} />
          </div>
        </div>
      </ShowIf>
    </>
  );
}
