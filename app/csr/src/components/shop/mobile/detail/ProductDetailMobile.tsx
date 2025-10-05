import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CartAddPopup from "@/components/cart/mobile/popup/CartAddPopup";
import BagIcon from "@/components/icons/bag";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { parseProductMetadata } from "@/lib/products";
import type { IProduct } from "@/models";

import type { ProductDetailProps } from "../../interface";
import ProductRecommendation from "../recommendation/ProductRecommendation";
import CartSheet from "./CartSheet";
import styles from "./ProductDetail.module.scss";
import ProductField from "./ProductField";

const MAX_WORDS = 25;

const ProductDetailMobile: React.FC<ProductDetailProps> = (props) => {
  const { product, navigate, recommendations, handleAddToCart, shop } = props;

  // State
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState<boolean>(false);
  const [showCartSheet, setShowCartSheet] = useState<boolean>(false);
  const [cartAdded, setCartAdded] = useState({ shown: false, quantity: 0 });
  const [scroll, setScroll] = useState<boolean>(false);

  // Computed state
  const parsedMetadata = parseProductMetadata(product?.metadata || []);
  const description = parsedMetadata.find((field) => field.isDescription);
  const fields = parsedMetadata.filter((field) => !field.isDescription);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 80);
    });
  }, []);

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

  const splittedDescription = (description?.content ?? "").split(" ");
  const canOverflow = splittedDescription.length > MAX_WORDS;
  const shownText = `${splittedDescription.slice(0, MAX_WORDS - 1).join(" ")}...`;

  const onAddToCart = (product: IProduct | null, priceID: string, quantity: number) => {
    setCartAdded({ shown: true, quantity });
    setShowCartSheet(false);

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

    const newQuantity = product?.quantity ? product?.quantity + quantity : quantity;

    if (product) {
      handleAddToCart(product, priceID, newQuantity);
    }

    reseCartAdded();
  };

  const reseCartAdded = () => {
    setTimeout(() => setCartAdded({ shown: false, quantity: 0 }), 2000);
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, left: 0 });
  }, [product]);

  return (
    <div className={styles.productDetail}>
      <ShowIf condition={showCartSheet}>
        <div className={styles.productDetail__overlay} />
        <CartSheet onAddToCart={onAddToCart} onCloseSheet={() => setShowCartSheet(false)} product={product} shop={shop} />
      </ShowIf>
      <ShowIf condition={scroll}>
        <div className={clsx(styles.productDetail__scrolledNavbar, styles.scrolledNavbar)}>
          <ArrowLeft className={styles.scrolledNavbar__back} onClick={() => navigate(-1)} />
          <div className={styles.scrolledNavbar__cart}>
            <BagIcon onClick={() => navigate("/cart")} />
            <ShowIf condition={!!((shop.cart?.products?.length ?? 0) > 0)}>
              <span className={styles.scrolledNavbar__quantity}>
                {(shop.cart?.products?.length ?? 0) > 9 ? "9+" : (shop.cart?.products?.length ?? 0)}
              </span>
            </ShowIf>
          </div>
        </div>
      </ShowIf>
      <div key={`product-${product?.id}`} className={styles.productDetail__header}>
        <img src={product?.image_url} alt={product?.name ?? "Product"} className={styles.productDetail__productImage} />
        <div className={styles.productDetail__back}>
          <ArrowLeft onClick={() => navigate(-1)} />
        </div>
        <div className={styles.productDetail__cart}>
          <ShowIf condition={cartAdded.shown}>
            <CartAddPopup onClosePopup={() => setCartAdded({ shown: false, quantity: 0 })} quantity={cartAdded.quantity} product={product} />
          </ShowIf>
          <BagIcon onClick={() => navigate("/cart")} />
          <ShowIf condition={!!((shop.cart?.products?.length ?? 0) > 0)}>
            <span className={styles.productDetail__quantity}>
              {(shop.cart?.products?.length ?? 0) > 9 ? "9+" : (shop.cart?.products?.length ?? 0)}
            </span>
          </ShowIf>
        </div>
      </div>
      <div className={styles.productDetail__mainSection}>
        <span className={styles.productDetail__category}>
          {product?.life_stage} | {product?.kind}
        </span>
        <span className={styles.productDetail__title}>{product?.name}</span>
        <span className={styles.productDetail__discountedPrice}>
          {currency}
          {formatMoney(finalPrice, shop.shopPolicy)}
        </span>
        <ShowIf condition={discountPercentage > 1e-6}>
          <div className={styles.productDetail__discountSection}>
            <span className={styles.productDetail__originalPrice}>
              {currency}
              {formatMoney(originalPrice, shop.shopPolicy)}
            </span>

            <span className={styles.productDetail__discount}>-{discountPercentage}%</span>
          </div>
        </ShowIf>
      </div>
      <div className={clsx(styles.productDetail__description, styles.description)}>
        <div className={styles.description__title}>{description?.title}</div>

        <ShowIf condition={!canOverflow || isDescriptionExpanded}>
          {description?.content.split("\n").map((line, index) => (
            <Markdown key={`${product?.name}-${index}`} remarkPlugins={[remarkGfm]} className={styles.productDetail__descriptionContent}>
              {line}
            </Markdown>
          ))}
        </ShowIf>

        <ShowIf condition={canOverflow && !isDescriptionExpanded}>
          <Markdown remarkPlugins={[remarkGfm]}>{shownText}</Markdown>
        </ShowIf>

        <ShowIf condition={canOverflow}>
          <ShowIf condition={isDescriptionExpanded}>
            <button type="button" onClick={() => setIsDescriptionExpanded(false)} className={styles.productDetail__expandButton}>
              Read Less
            </button>
          </ShowIf>
          <ShowIf condition={!isDescriptionExpanded}>
            <button type="button" onClick={() => setIsDescriptionExpanded(true)} className={styles.productDetail__expandButton}>
              Read More
            </button>
          </ShowIf>
        </ShowIf>
      </div>
      <div className={styles.productDetail__fields}>
        {fields.map((field, index) => {
          const isLast = index === fields.length - 1;
          return <ProductField key={field.title} title={field.title} content={field.content} isLast={isLast} />;
        })}
      </div>
      <div className={styles.productDetail__recommendation}>
        <ProductRecommendation products={recommendations} title="Most popular with" navigate={navigate} shop={shop} />
      </div>
      <div className={styles.productDetail__footer}>
        <ShowIf condition={!product?.is_out_of_stock}>
          <button type="button" onClick={() => setShowCartSheet(true)} className={styles.productDetail__addToCart}>
            Add to Cart
          </button>
        </ShowIf>

        <ShowIf condition={!!product?.is_out_of_stock}>
          <button type="button" disabled className={styles.productDetail__addToCart}>
            Out of Stock
          </button>
        </ShowIf>
      </div>
    </div>
  );
};

export default ProductDetailMobile;
