import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { parseProductMetadata } from "@/lib/products";
import type { IProduct } from "@/models";

import type { ShopProps } from "../../interface";
import styles from "./Product.module.scss";

const Products: React.FC<ShopProps & { product: IProduct }> = (props) => {
  const { product, navigate, shop } = props;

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

  const parsedMetadata = parseProductMetadata(product.metadata);
  const description = parsedMetadata.find((field) => field.isDescription);

  return (
    <div onClick={() => navigate(`/shop/${product.id}`, { state: { product } })} className={styles.product}>
      <div className={styles.product__thumbnail}>
        <img alt={product.name} className={styles.product__image} src={product.image_url} />
      </div>
      <span className={styles.product__title}>{product.name}</span>
      <span className={styles.product__description}>{description?.content.replace(/[#_*~`>]/g, "").replace(/&[a-z]+;/g, "")}</span>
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
};

export default Products;
