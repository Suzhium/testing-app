import { startCase } from "lodash-es";
import { ArrowLeftIcon, CalendarFoldIcon, CopyIcon } from "lucide-react";
import moment from "moment";
import { type FC } from "react";

import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import type { ICartCourseSubscription } from "@/models";
import { env } from "@env";

import type { ActivityDetailProps } from "../../interface";
import styles from "./styles.module.scss";

export const ActivityCourseDetail: FC<ActivityDetailProps> = (props) => {
  const { navigate, cart, handleCopy, shop } = props;

  let currency = cart?.currency || "sgd";
  currency = convertISOCurrencyToSymbol(currency);

  const detail =
    cart.custom_detail && typeof cart.custom_detail === "object" && "subscription_is_membership" in cart.custom_detail
      ? (cart.custom_detail as unknown as ICartCourseSubscription)
      : undefined;

  if (!detail) return null;

  return (
    <div className={styles.mobile}>
      <div className={styles.mobile__header}>
        <button type="button" className={styles.mobile__header_button} onClick={() => navigate(-1)}>
          <ArrowLeftIcon className={styles.mobile__header_icon} />
        </button>
        <div className={styles.mobile__title}>Course Subscription Details</div>
      </div>
      <div className={styles.mobile__container}>
        <div className={styles.mobile__content}>
          <div className={styles.mobile__content_card}>
            <div className={[styles.mobile__content_header, styles.mobile__content_header_course].join(" ")}>
              <div className={styles.mobile__content_header_title_container}>
                <div className={styles.mobile__content_header_row_container}>
                  <div className={styles.mobile__content_header_row_test_image}>
                    <img src={detail.images?.header_image ? detail.images.header_image : "/Zora-Health-Sq-Orange-150x150.png"} alt="activity" />
                  </div>
                  <div className={styles.mobile__content_header_row_test_detail}>
                    <div className={styles.mobile__content_header_title}>{detail.name} (12-Month Subscription)</div>
                    <div className={styles.mobile__content_header_subtitle}>
                      <CalendarFoldIcon size={16} />
                      <span>Renews on {moment(detail.subscription_end_date).format("D MMM yyyy")}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.mobile__content_header_title_cta}>
                  <Button
                    size="lg"
                    onClick={() => {
                      window.location.href = `${env.VITE_SSR_URL}/learn/courses/${detail.slug}`;
                    }}
                  >
                    View Course
                  </Button>
                  <Button
                    variant="outlined"
                    size="lg"
                    onClick={() => {
                      window.location.href = `${env.VITE_SSR_URL}/subscription`;
                    }}
                  >
                    Manage Subscription
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_card_content}>
              <div className={styles.mobile__content_card_title}>Payment Details</div>
              <div className={styles.mobile__content_card_product_container}>
                {cart.products.map((product) => (
                  <div key={product.id} className={styles.mobile__content_card_product_box}>
                    <div className={styles.mobile__content_card_product_details}>
                      <div className={styles.mobile__content_card_product_name}>
                        {/* biome-ignore lint: */}
                        {(cart.custom_detail as any)?.test ?? "Test Order"}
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
              <ShowIf condition={cart.amount_cents > 0}>
                <div className={styles.mobile__sidebar_row}>
                  <div className={styles.mobile__sidebar_row_name}>Paid By</div>
                  <div className={styles.mobile__sidebar_row_value}>
                    {startCase(cart.payment_method)}
                    {cart.payment_method === "card" ? ` (${cart.last_4_digits})` : null}
                  </div>
                </div>
              </ShowIf>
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
          <div className={styles.space_mt_0_5} />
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
      <div className={styles.space_mt_10} />
    </div>
  );
};

export default ActivityCourseDetail;
