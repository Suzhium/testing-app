import { Button } from "@/components/common/button";
import ProductRecommendation from "@/components/shop/mobile/recommendation/ProductRecommendation";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import clsx from "clsx";
import { omit } from "lodash-es";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

import type { CartProps } from "../interface";
import styles from "./Cart.module.scss";
import Products from "./Products";
import Services from "./Services";

const CartMobile: React.FC<CartProps> = (props) => {
  const {
    navigate,
    recommendations,
    totalShipping,
    totalItems,
    totalPrice,
    totalOriginalPrice,
    products,
    services,
    shop,
    totalMembershipDiscount,
    handleClearCart,
    handleCheckout,
    isLoading,
  } = props;

  useEffect(() => {
    document.body.style.backgroundColor = "#F7F8FA";

    return () => {
      document.body.style.backgroundColor = "unset";
    };
  }, []);

  let currency = "sgd";
  if (shop.shopPolicy) {
    currency = shop.shopPolicy.currency;
  }

  currency = convertISOCurrencyToSymbol(currency);

  const calculation = [
    {
      text: `Items Total (${totalItems} Items)`,
      price: totalOriginalPrice,
      type: "cost",
    },
    {
      text: "Membership Discount",
      price: totalMembershipDiscount,
      type: "discount",
    },
    {
      text: "Shipping",
      price: totalShipping,
      type: "cost",
    },
    ...(shop.cart?.discounts || []).map((discount) => ({
      text: discount.name,
      price: discount.amount_cents / 100,
      type: "discount",
    })),
  ];

  return (
    <div className={styles.cart}>
      <div className={styles.cart__header}>
        <ArrowLeft onClick={() => navigate("/shop")} />
        <span>My Cart</span>
      </div>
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
        <div className={clsx(styles.cart__items, styles.items)}>
          <div className={styles.items__header}>
            <span className={styles.items__title}>{totalItems} Items</span>
            <button type="button" className={styles.items__clearButton} onClick={handleClearCart}>
              Clear All
            </button>
          </div>
          <ShowIf condition={products.length > 0}>
            <Products totalPrice={(products || []).reduce((acc, val) => acc + val.final_price, 0)} {...omit(props, "totalPrice")} />
          </ShowIf>
          <ShowIf condition={services.length > 0 && products.length > 0}>
            <hr className={styles.items__divider} />
          </ShowIf>
          <ShowIf condition={services.length > 0}>
            <Services {...props} />
          </ShowIf>
        </div>
        <div className={styles.cart__cost}>
          {calculation.map((cost) => {
            if (cost.price === 0) {
              return null;
            }

            return (
              <div
                key={cost.text}
                className={clsx(styles.pricing__calculation, cost.type === "discount" ? styles.pricing__discount : styles.pricing__cost)}
              >
                <span>{cost.text}</span>

                <span>
                  {cost.type === "discount" && "-"}
                  {currency}
                  {formatMoney(Math.abs(cost.price), shop.shopPolicy)}
                </span>
              </div>
            );
          })}
          <div className={styles.cart__total}>
            <span>Total</span>
            <span>
              {currency}
              {formatMoney(totalPrice, shop.shopPolicy)}
            </span>
          </div>
        </div>
        <ProductRecommendation products={recommendations} title="Recommended for you" navigate={navigate} shop={shop} />
        <div className={clsx(styles.cart__footer, styles.footer)}>
          <div className={styles.footer__total}>
            <span className={styles.footer__text}>Total</span>
            <span className={styles.footer__price}>
              {currency}
              {formatMoney(totalPrice, shop.shopPolicy)}
            </span>
          </div>
          <Button type="button" onClick={handleCheckout} className={styles.footer__button} disabled={isLoading}>
            Checkout
          </Button>
        </div>
      </ShowIf>
    </div>
  );
};

export default CartMobile;
