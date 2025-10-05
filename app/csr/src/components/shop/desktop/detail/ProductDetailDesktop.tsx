import NumberFlow from "@number-flow/react";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, MinusIcon, PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { Link } from "react-router-dom";
import remarkGfm from "remark-gfm";

import { cartPopupAtom } from "@/atoms/cart-popup";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { parseProductMetadata } from "@/lib/products";

import type { ProductDetailProps } from "../../interface";
import ProductRecommendation from "../recommendation/ProductRecommendation";
import styles from "./ProductDetail.module.scss";
import ProductField from "./ProductField";

const ProductDetailDesktop: React.FC<ProductDetailProps> = (props) => {
  const { product, recommendations, handleAddToCart, shop, navigate } = props;

  // State
  const [, setCartPopup] = useAtom(cartPopupAtom);
  const [quantity, setQuantity] = useState(shop.cart?.products?.find((p) => p.id === product?.id)?.quantity ?? 1);

  // Computed state
  const parsedMetadata = parseProductMetadata(product?.metadata || []);
  const description = parsedMetadata.find((field) => field.isDescription);
  const fields = parsedMetadata.filter((field) => !field.isDescription);

  let finalPrice = 0;
  let originalPrice = 0;
  let discountPercentage = 0;
  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  if ((product?.prices || []).length > 0) {
    finalPrice = (product?.prices[0]?.final_price ?? 0) / 100.0;
    originalPrice = (product?.prices[0]?.original_price ?? 0) / 100.0;
    discountPercentage = product?.prices[0]?.discount_percentage ?? 0;
  }

  currency = convertISOCurrencyToSymbol(currency);

  const onAddToCart = (quantity: number) => {
    setCartPopup({
      showPopup: true,
      id: product?.id,
      title: product?.name,
      priceId: product?.prices[0]?.id,
      finalPrice: product?.prices[0]?.final_price,
      originalPrice: product?.prices[0]?.original_price,
      discount: product?.prices[0]?.discount,
      discountPercentage: product?.prices[0]?.discount_percentage,
      imageUrl: product?.image_url,
      quantity,
    });

    const newQuantity = product?.quantity ? product?.quantity + quantity : quantity;

    if (product) {
      handleAddToCart(product, product?.prices[0]?.id ?? "", newQuantity);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, left: 0 });

    setQuantity(shop.cart?.products?.find((p) => p.id === product?.id)?.quantity ?? 1);
  }, [product]);

  return (
    <div className={styles.productDetail}>
      <Link to={"/shop"}>
        <ArrowLeft className={styles.productDetail__back} />
      </Link>
      <div className={styles.productDetail__detail}>
        <div className={styles.productDetail__thumbnail}>
          <div className={styles.productDetail__image}>
            <img alt={product?.name} src={product?.image_url} />
          </div>
        </div>
        <div className={clsx(styles.productDetail__product, styles.product)}>
          <span className={styles.product__title}>{product?.name}</span>
          <div className={styles.product__prices}>
            <span className={styles.product__discountedPrice}>
              {currency}
              {formatMoney(finalPrice, shop.shopPolicy)}
            </span>
            <ShowIf condition={discountPercentage > 1e-6}>
              <span className={styles.product__originalPrice}>
                {currency}
                {formatMoney(originalPrice, shop.shopPolicy)}
              </span>
              <span className={styles.product__discount}>-{discountPercentage}%</span>
            </ShowIf>
          </div>

          <ShowIf condition={!!product?.is_out_of_stock}>
            <button disabled type="button" className={styles.product__addToCart}>
              Out of Stock
            </button>
          </ShowIf>

          <ShowIf condition={!product?.is_out_of_stock}>
            <div className={styles.productDetail__quantityContainer}>
              <div className={styles.productDetail__quantityTitle}>
                Quantity {!!product?.quantity && <span className={styles.productDetail__currentQuantity}> ({product?.quantity} in Cart)</span>}
              </div>
              <div className={styles.productDetail__quantity}>
                <button
                  type="button"
                  className={styles.productDetail__quantityButton}
                  onClick={() => setQuantity(quantity - 1)}
                  disabled={quantity === 1}
                >
                  <MinusIcon size={16} />
                </button>
                <NumberFlow value={quantity} format={{ useGrouping: false }} aria-hidden="true" willChange />
                <button type="button" className={styles.productDetail__quantityButton} onClick={() => setQuantity(quantity + 1)}>
                  <PlusIcon size={16} />
                </button>
              </div>
            </div>

            <button onClick={() => onAddToCart(quantity)} type="button" className={styles.product__addToCart}>
              Add to Cart
            </button>
          </ShowIf>

          <ShowIf condition={!!description}>
            <div>
              <span className={styles.product__descriptionTitle}> {description?.title} </span>
              <div className={styles.product__description}>
                {description?.content.split("\n").map((line, index) => (
                  <Markdown key={`${product?.name}-${index}`} remarkPlugins={[remarkGfm]} className={styles.product__descriptionContent}>
                    {line}
                  </Markdown>
                ))}
              </div>
            </div>
          </ShowIf>

          <div className={styles.product__fields}>
            {fields.map((field) => (
              <ProductField key={field.title} title={field.title} content={field.content} />
            ))}
          </div>
        </div>
      </div>
      <ProductRecommendation products={recommendations} title="Most popular with" navigate={navigate} shop={shop} />
    </div>
  );
};

export default ProductDetailDesktop;
