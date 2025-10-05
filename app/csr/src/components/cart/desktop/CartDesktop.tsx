import ProductRecommendation from "@/components/shop/desktop/recommendation/ProductRecommendation";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import { omit } from "lodash-es";

import type { CartProps } from "../interface";
import styles from "./Cart.module.scss";
import Pricing from "./Pricing";
import { ProductHeader, Products } from "./Products";
import Services from "./Services";

const CartDesktop: React.FC<CartProps> = (props) => {
  const {
    recommendations,
    services,
    products,
    totalDiscount,
    totalItems,
    totalPrice,
    navigate,
    shop,
    totalShipping,
    totalMembershipDiscount,
    totalOriginalPrice,
    handleCheckout,
    isLoading,
  } = props;

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);

  return (
    <div className={styles.cart}>
      <span className={styles.cart__title}>My Cart</span>
      <ShowIf condition={(shop.cart?.products?.length ?? 0) === 0}>
        <div className={styles.cart__empty_container}>
          <img alt="Empty Cart" className={styles.cart__empty_image} src="/assets/il-no-cart.webp" />
          <p className={styles.cart__empty_title}>Your cart is empty</p>
          <p className={styles.cart__empty_subtitle}>Browse our selection and add items that fits your needs</p>
          <button type="button" className={styles.cart__empty_button} onClick={() => navigate("/shop")}>
            Return to Shop
          </button>
        </div>
      </ShowIf>
      <ShowIf condition={(shop.cart?.products?.length ?? 0) > 0}>
        <div className={styles.cart__section}>
          <div className={styles.cart__item_container}>
            <ProductHeader {...props} />
            <ShowIf condition={products.length > 0}>
              <Products totalPrice={(products || []).reduce((acc, val) => acc + val.final_price, 0)} {...omit(props, "totalPrice")} />
            </ShowIf>
            <ShowIf condition={services.length > 0}>
              <Services {...props} />
            </ShowIf>
          </div>
          <Pricing
            totalItems={totalItems}
            totalPrice={totalPrice}
            totalOriginalPrice={totalOriginalPrice}
            totalDiscount={totalDiscount}
            totalShipping={totalShipping}
            totalMembershipDiscount={totalMembershipDiscount}
            additionalCalculations={(shop.cart?.discounts || []).map((discount) => ({
              text: discount.name,
              price: discount.amount_cents / 100,
              type: "discount",
            }))}
            handleCheckout={handleCheckout}
            isLoading={isLoading}
            shop={shop}
          />
        </div>
        <ProductRecommendation title="Recommended for you" products={recommendations} navigate={navigate} shop={shop} />
      </ShowIf>
    </div>
  );
};

export default CartDesktop;
