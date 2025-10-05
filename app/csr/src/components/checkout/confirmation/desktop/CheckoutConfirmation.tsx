import clsx from "clsx";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { useAtom } from "jotai";
import { startCase } from "lodash-es";
import { X } from "lucide-react";
import moment from "moment";

import { tokenAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import { PATH_HOME } from "@/constants";
import type { ConfirmationProps } from "../interface";
import styles from "./CheckoutConfirmation.module.scss";

countries.registerLocale(enLocale);
const CheckoutConfirmation: React.FC<ConfirmationProps> = (props) => {
  const { cart, totalShipping, totalOriginalPrice, totalPrice, totalMembershipDiscount, currency, navigate, shop, user } = props;
  const [token] = useAtom(tokenAtom);

  const deliveryDetails: { title: string; content: string[] }[] = [];
  if (!!cart?.shipping && cart.shipping.length > 0 && !!cart.shipping[0]?.recipient) {
    deliveryDetails.push({
      title: "Recipient",
      content: [cart.shipping[0].recipient, cart.shipping[0].phone_number],
    });
  }
  if (!!cart?.shipping && cart.shipping.length > 0 && !!cart.shipping[0]?.address_line1) {
    deliveryDetails.push({
      title: "Shipping Address",
      content: [
        `${cart.shipping[0].address_line1} \n${cart.shipping[0].address_line2} \n${countries.getName(cart.shipping[0].country, "en")}, ${cart.shipping[0].postal_code}`,
      ],
    });
  }

  if (!!cart?.latest_delivery_estimation && !!cart?.delivery_estimation) {
    deliveryDetails.push({
      title: "Estimated Delivery Date",
      content: [`${moment(cart.delivery_estimation).format("D MMM YYYY")} to ${moment(cart.latest_delivery_estimation).format("D MMM YYYY")}`],
    });
  }

  const paymentDetails: { title: string; content: string[] }[] = [];
  if (cart?.payment_method) {
    paymentDetails.push({
      title: "Payment Method",
      content: [`${startCase(cart.payment_method)} ${cart.payment_method === "card" ? `(${cart.last_4_digits})` : ""}`],
    });
  }
  if (!!cart?.shipping && !!cart.checked_out_at) {
    paymentDetails.push({
      title: "Payment Date",
      content: [moment(cart.checked_out_at).format("D MMM YYYY, HH:mm:ss")],
    });
  }
  if (!!cart?.shipping && cart.shipping.length > 0 && !!cart.shipping[0]?.address_line1) {
    paymentDetails.push({
      title: "Billing Address",
      content: [
        `${cart.shipping[0].address_line1} \n${cart.shipping[0].address_line2} \n${countries.getName(cart.shipping[0].country, "en")}, ${cart.shipping[0].postal_code}`,
      ],
    });
  }

  const calculations = [
    {
      text: `Items Total (${cart?.total_quantity || 0} Items)`,
      price: totalOriginalPrice,
      type: "cost",
    },
    {
      text: "Membership Discount",
      price: Math.abs(totalMembershipDiscount),
      type: "discount",
    },
    {
      text: "Shipping",
      price: totalShipping,
      type: "cost",
    },
    ...(cart?.discounts || []).map((discount) => ({
      text: discount.name,
      price: discount.amount_cents / 100,
      type: "discount",
    })),
    {
      text: "Total",
      price: totalPrice,
      type: "total",
    },
  ];

  return (
    <div className={styles.checkoutConfirmation}>
      <ShowIf condition={token.role === "guest"}>
        <div className={clsx(styles.checkoutConfirmation__guest, styles.guest)}>
          <span className={styles.guest__title}>Manage your order by creating an account</span>
          <button className={styles.guest__button} type="button" onClick={() => navigate("/register?redirectTo=/activity")}>
            Create Account
          </button>
          <X className={styles.guest__close} onClick={() => navigate(PATH_HOME)} />
        </div>
      </ShowIf>
      <div className={clsx(styles.checkoutConfirmation__header, styles.header)}>
        <div className={styles.header__content}>
          <span className={styles.header__title}>Thank you for shopping with us!</span>
          <span className={styles.header__description}>
            We have sent your order confirmation details to <span className={styles.header__important}>{user.email}.</span>
          </span>
          <span className={styles.header__description}>
            You should receive your order between{" "}
            <span className={styles.header__important}>
              {moment(cart?.delivery_estimation).format("D MMM")} and {moment(cart?.latest_delivery_estimation).format("D MMM")}.
            </span>
          </span>
        </div>
        <ShowIf condition={token.role === "user"}>
          <X className={styles.header__closeButton} onClick={() => navigate(PATH_HOME)} />
        </ShowIf>
      </div>
      <div className={styles.checkoutConfirmation__detail}>
        <div className={clsx(styles.checkoutConfirmation__order, styles.order)}>
          <span className={styles.order__header}>We have received your order</span>
          <span className={styles.order__id}>Order ID: {cart?.id}</span>
          <span className={styles.order__date}>Order Date: {moment(cart?.checked_out_at).format("D MMM YYYY")}</span>
          <div className={clsx(styles.order__delivery, styles.delivery)}>
            <span className={styles.delivery__header}>Delivery Details</span>
            <div className={styles.delivery__details}>
              {deliveryDetails.map((detail) => (
                <div className={styles.delivery__section} key={detail.title}>
                  <span className={styles.delivery__title}>{detail.title}</span>
                  {detail.content.map((content) => (
                    <span className={styles.delivery__content} key={content}>
                      {content}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className={clsx(styles.order__payment, styles.payment)}>
            <span className={styles.payment__header}>Payment Details</span>
            <div className={styles.payment__details}>
              {paymentDetails.map((detail) => (
                <div className={styles.payment__section} key={detail.title}>
                  <span className={styles.payment__title}>{detail.title}</span>
                  {detail.content.map((content) => (
                    <span className={styles.payment__content} key={content}>
                      {content}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={clsx(styles.checkoutConfirmation__summary, styles.summary)}>
          <span className={styles.summary__header}>Order Summary</span>
          <div className={styles.summary__items}>
            {(cart?.products || []).map((product) => {
              const finalPrice = product.final_price / 100;
              const originalPrice = product.original_price / 100;

              let currency = "sgd";
              if (shop.shopPolicy) {
                currency = shop.shopPolicy.currency;
              }

              currency = convertISOCurrencyToSymbol(currency);

              return (
                <div key={product.id} className={clsx(styles.summary__item, styles.item)}>
                  <div className={styles.item__image}>
                    <img src={product.image_url} alt={product.name} />
                  </div>
                  <div className={styles.item__detail}>
                    <span className={styles.item__title}>{product.name}</span>
                    <span className={styles.item__quantity}>x{product.quantity}</span>
                  </div>
                  <div className={styles.item__pricing}>
                    <span className={styles.item__discountedPrice}>
                      {currency}
                      {formatMoney(finalPrice, shop.shopPolicy)}
                    </span>
                    {originalPrice !== finalPrice && (
                      <span className={styles.item__originalPrice}>
                        {currency}
                        {formatMoney(originalPrice, shop.shopPolicy)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.checkoutConfirmation__calculations}>
            {calculations
              .filter((c) => (c.price > 0 && c.type !== "total") || c.type === "total")
              .map((calculation) => (
                <div
                  key={calculation.text}
                  className={clsx(
                    styles.checkoutConfirmation__calculation,
                    styles.calculation,
                    calculation.type === "total" && styles.calculation__total,
                    calculation.type === "cost" && styles.calculation__cost,
                    calculation.type === "discount" && styles.calculation__discount,
                  )}
                >
                  <span className={clsx(styles.calculation__text, `${styles.calculation__}${calculation.type}`)}>{calculation.text}</span>
                  <span className={clsx(styles.calculation__price)}>
                    {currency}
                    {formatMoney(Math.abs(calculation.price), shop.shopPolicy)}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutConfirmation;
