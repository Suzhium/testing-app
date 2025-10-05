import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { parseProductMetadata } from "@/lib/products";
import type { IProduct } from "@/models";

import type { ShopProps } from "../../interface";
import styles from "./ProductList.module.scss";

const Product: React.FC<ShopProps & { product: IProduct }> = (props) => {
  const { navigate, product, shop } = props;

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
  const _description = parsedMetadata.find((field) => field.isDescription);

  return (
    <div onClick={() => navigate(`/shop/${product.id}`, { state: { product } })} key={product.name} className={styles.products__card}>
      <div className={styles.products__image}>
        <img src={product.image_url} alt={product.name} />
      </div>
      <span className={styles.products__title}>{product.name}</span>
      <span className={styles.products__discountedPrice}>
        {currency}
        {formatMoney(finalPrice, shop.shopPolicy)}
      </span>
      <ShowIf condition={discountPercentage > 1e-6}>
        <div className={styles.products__discountSection}>
          <span className={styles.products__originalPrice}>
            {currency}
            {formatMoney(originalPrice, shop.shopPolicy)}
          </span>

          <span className={styles.products__discount}>-{discountPercentage}%</span>
        </div>
      </ShowIf>
    </div>
  );
};

export default Product;
