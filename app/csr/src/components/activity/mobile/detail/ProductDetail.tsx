import clsx from "clsx";
import countries from "i18n-iso-countries";
import { startCase } from "lodash-es";
import { ArrowLeftIcon, ChevronDownIcon, ChevronRightIcon, ChevronUpIcon, CopyIcon } from "lucide-react";
import moment from "moment";
import { type FC, useState } from "react";
import { CSSTransition } from "react-transition-group";

import MapIcon from "@/assets/checkout/map_point.svg";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import type { ICartShipping } from "@/models";

import type { ActivityDetailProps } from "../../interface";
import styles from "./styles.module.scss";

export const ActivityProductDetail: FC<ActivityDetailProps> = (props) => {
  const { navigate, cart, totalMembershipDiscount, totalOriginalPrice, totalShipping, handleCopy, shop } = props;

  const [isExpanded, setIsExpanded] = useState(false);

  let currency = cart?.currency || "sgd";
  currency = convertISOCurrencyToSymbol(currency);

  const calculations = [
    {
      text: `Items Total (${cart?.total_quantity || 0} items)`,
      type: "cost",
      price: totalOriginalPrice,
    },
    {
      text: "Membership Discount",
      price: Math.abs(totalMembershipDiscount),
      type: "discount",
    },
    {
      text: "Shipping",
      type: "cost",
      price: totalShipping,
    },
    ...(cart?.discounts || []).map((discount) => ({
      text: discount.name,
      price: discount.amount_cents / 100,
      type: "discount",
    })),
  ];

  const shipping = ((cart.shipping ?? [])[0] ?? {}) as ICartShipping;

  return (
    <div className={styles.mobile}>
      <div className={styles.mobile__header}>
        <button type="button" className={styles.mobile__header_button} onClick={() => navigate(-1)}>
          <ArrowLeftIcon className={styles.mobile__header_icon} />
        </button>
        <div className={styles.mobile__title}>Order Details</div>
      </div>
      <div className={styles.mobile__container}>
        <div className={styles.mobile__content}>
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_header}>
              <div className={styles.mobile__content_header_title_container}>
                <div className={styles.mobile__content_header_title}>
                  <ShowIf condition={cart.status === "confirmed"}>Order Confirmed</ShowIf>
                  <ShowIf condition={cart.status === "shipped"}>Order Shipped</ShowIf>
                  <ShowIf condition={cart.status === "completed"}>Order Completed</ShowIf>
                </div>

                <div className={styles.mobile__content_header_subtitle}>
                  <ShowIf condition={cart.status === "shipped" && !!cart.receive_by}>Receive by {moment(cart.receive_by).format("D MMM")}</ShowIf>
                  <ShowIf condition={cart.status === "completed" && (!!cart.delivered_at || !!cart.receive_by)}>
                    {cart.delivered_at ? "Delivered at" : "Receive by"} {moment(cart.delivered_at || cart.receive_by).format("D MMM")}
                  </ShowIf>
                  <ShowIf condition={cart.status === "confirmed" && !!cart.delivery_estimation && !!cart.latest_delivery_estimation}>
                    Receive between {moment(cart.delivery_estimation).format("D MMM yyyy")} to{" "}
                    {moment(cart.latest_delivery_estimation).format("D MMM yyyy")}
                  </ShowIf>
                </div>
              </div>
              <ChevronRightIcon className={styles.mobile__content_header_icon} />
            </div>
            <div className={styles.mobile__content_card_content}>
              <div className={styles.mobile__content_card_title}>Delivery Information</div>
              <div className={styles.mobile__content_address_container}>
                <img className={styles.mobile__content_address_icon} src={MapIcon} alt="pinpoint" />

                <div className={styles.mobile__content_address_col}>
                  <div className={styles.mobile__content_address_recipient}>
                    {shipping?.recipient} <span className={styles.mobile__content_address_phone_number}>{shipping.phone_number}</span>
                  </div>
                  <div className={styles.mobile__content_address_line}>{shipping.address_line1}</div>
                  <div className={styles.mobile__content_address_line}>{shipping.address_line2}</div>
                  <div className={styles.mobile__content_address_line}>{`${countries.getName(shipping.country, "en")}, ${shipping.postal_code}`}</div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_card_content}>
              <div className={styles.mobile__content_card_title}>{cart.total_quantity} Items</div>
              <div className={styles.mobile__content_card_product_container}>
                {cart.products.map((product) => (
                  <div key={product.id} className={styles.mobile__content_card_product_box}>
                    <div className={styles.mobile__content_card_product_image}>
                      <img src={product.image_url} alt="activity" />
                    </div>
                    <div className={styles.mobile__content_card_product_details}>
                      <div className={styles.mobile__content_card_product_name}>{product.name}</div>
                      <div className={styles.mobile__content_card_product_subname}>
                        <div className={styles.mobile__content_card_product_variant}> </div>
                        <div className={styles.mobile__content_card_product_quantity}>x{product.quantity}</div>
                      </div>
                      <div className={styles.mobile__content_card_product_pricing}>
                        <ShowIf condition={product.discount > 0}>
                          <div className={styles.mobile__content_card_product_original_price}>
                            {currency}
                            {formatMoney((product.original_price ?? 0) / 100, shop.shopPolicy)}
                          </div>
                        </ShowIf>
                        <div className={styles.mobile__content_card_product_final_price}>
                          {currency}
                          {formatMoney((product.final_price ?? 0) / 100, shop.shopPolicy)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <CSSTransition
                  in={isExpanded}
                  timeout={300}
                  classNames={{
                    enter: styles.expandEnter,
                    enterActive: styles.expandEnterActive,
                    exit: styles.expandExit,
                    exitActive: styles.expandExitActive,
                  }}
                  unmountOnExit
                >
                  <div>
                    <div className={styles.mobile__content_card_product_divider} />

                    <div className={styles.mobile__content_card_pricing_col}>
                      {calculations
                        .filter((c) => c.price > 0)
                        .map((calculation) => (
                          <div key={calculation.text} className={styles.mobile__content_card_pricing_row}>
                            <div
                              className={clsx(
                                calculation.type === "discount"
                                  ? styles.mobile__content_card_pricing_name_value_orange
                                  : styles.mobile__content_card_pricing_name_value,
                              )}
                            >
                              {calculation.text}
                            </div>
                            <div
                              className={clsx(
                                calculation.type === "discount"
                                  ? styles.mobile__content_card_pricing_row_value_orange
                                  : styles.mobile__content_card_pricing_row_value,
                              )}
                            >
                              {calculation.type === "discount" && "-"}
                              {currency}
                              {formatMoney(calculation.price, shop.shopPolicy)}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </CSSTransition>
                <div className={styles.mobile__content_card_product_divider} />
                <div className={styles.mobile__content_card_footer}>
                  <div className={styles.mobile__content_card_footer_total_title}>Total</div>
                  <div className={styles.mobile__content_card_footer_total}>
                    <div className={styles.mobile__content_card_footer_price}>
                      {currency}
                      {formatMoney(cart.amount_cents / 100, shop.shopPolicy)}
                    </div>
                    <ShowIf condition={cart.discount_cents > 0}>
                      <div className={styles.mobile__content_card_footer_saved_price}>
                        Saved {currency}
                        {formatMoney(cart.discount_cents / 100, shop.shopPolicy)}
                      </div>
                    </ShowIf>
                  </div>
                  <div className={styles.mobile__content_card_footer_total_arrow} onClick={() => setIsExpanded(!isExpanded)}>
                    <ShowIf condition={!isExpanded}>
                      <ChevronDownIcon className={styles.mobile__content_card_footer_arrow_icon} />
                    </ShowIf>
                    <ShowIf condition={isExpanded}>
                      <ChevronUpIcon className={styles.mobile__content_card_footer_arrow_icon} />
                    </ShowIf>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.mobile__sidebar}>
          <div className={styles.mobile__sidebar_card}>
            <div className={styles.mobile__sidebar_title}>Transaction Details</div>
            <div className={styles.mobile__sidebar_col}>
              <div className={styles.mobile__sidebar_row}>
                <div className={styles.mobile__sidebar_row_name}>Order ID</div>
                <div className={styles.mobile__sidebar_row_value}>
                  <div className={styles.mobile__sidebar_order_id_container}>
                    <div className={styles.mobile__sidebar_order_id}>#{cart.id}</div>
                    <div className={styles.mobile__sidebar_order_id_copy}>
                      <CopyIcon
                        className={styles.mobile__sidebar_order_id_copy_icon}
                        onClick={() => {
                          handleCopy(cart.id);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.mobile__sidebar_row}>
                <div className={styles.mobile__sidebar_row_name}>Paid By</div>
                <div className={styles.mobile__sidebar_row_value}>
                  {startCase(cart.payment_method)}
                  {cart.payment_method === "card" ? ` (${cart.last_4_digits})` : null}
                </div>
              </div>
              <ShowIf condition={!!cart.checked_out_at}>
                <div className={styles.mobile__sidebar_row}>
                  <div className={styles.mobile__sidebar_row_name}>Order Date</div>
                  <div className={styles.mobile__sidebar_row_value}>{moment(cart.checked_out_at).format("D MMM yyyy, HH:mm:ss")}</div>
                </div>
              </ShowIf>
              <ShowIf condition={!!cart.paid_at}>
                <div className={styles.mobile__sidebar_row}>
                  <div className={styles.mobile__sidebar_row_name}>Payment Date</div>
                  <div className={styles.mobile__sidebar_row_value}>{moment(cart.paid_at).format("D MMM yyyy, HH:mm:ss")}</div>
                </div>
              </ShowIf>
            </div>
            {/* <Button className={styles.mobile__sidebar_button} variant="outlined">
              Download Invoice
            </Button> */}
          </div>
          <div className={styles.mobile__sidebar_card}>
            <div className={styles.mobile__sidebar_title}>Need Help?</div>
            <div className={styles.mobile__sidebar_help_caption}>
              If you are facing any issues with your order, you may contact us at{" "}
              <a className={styles.mobile__sidebar_help_link} href="mailto:hello@zorahealth.co">
                hello@zorahealth.co
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityProductDetail;
