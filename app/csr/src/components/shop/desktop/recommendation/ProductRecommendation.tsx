import clsx from "clsx";

import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { parseProductMetadata } from "@/lib/products";

import type { ProductRecommendationProps } from "../../interface";
import styles from "./ProductRecommendation.module.scss";

export default function ProductRecommendation({ title, products, navigate, shop }: ProductRecommendationProps) {
  return (
    <ShowIf condition={products.length > 0}>
      <div className={styles.productRecommendation}>
        <span className={styles.productRecommendation__title}>{title}</span>
        <div className={styles.productRecommendation__products}>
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
            const metadata = parseProductMetadata(product.metadata);
            const description = metadata.find((item) => item.isDescription)?.content ?? "";

            return (
              <div key={product.id} className={clsx(styles.productReommendation__product, styles.product)}>
                <button
                  type="button"
                  className={styles.product__thumbnail}
                  onClick={() => {
                    // Force full navigation to trigger component remount
                    navigate(`/shop/${product.id}`, {
                      state: { product, timestamp: Date.now() },
                      replace: true,
                      flushSync: true,
                    });
                  }}
                >
                  <img alt={product.name} className={styles.product__image} src={product.image_url} />
                </button>
                <span className={styles.product__title}>{product.name}</span>
                <span className={styles.product__description}>{description}</span>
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
        </div>
      </div>
    </ShowIf>
  );
}
