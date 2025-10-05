import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import { startCase } from "lodash-es";
import { ArrowLeftIcon, CalendarFoldIcon, CopyIcon } from "lucide-react";
import moment from "moment";
import { type FC, useState } from "react";

import type { ActivityDetailProps } from "../../interface";
import styles from "./styles.module.scss";

export const ActivityTestDetail: FC<ActivityDetailProps> = (props) => {
  const { navigate, cart, handleCopy, shop } = props;

  const [_showSheet, _setShowSheet] = useState(false);

  let currency = cart?.currency || "sgd";
  currency = convertISOCurrencyToSymbol(currency);

  return (
    <div className={styles.mobile}>
      <div className={styles.mobile__header}>
        <button type="button" className={styles.mobile__header_button} onClick={() => navigate(-1)}>
          <ArrowLeftIcon className={styles.mobile__header_icon} />
        </button>
        <div className={styles.mobile__title}>Test Details</div>
      </div>
      <div className={styles.mobile__container}>
        <div className={styles.mobile__content}>
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_header}>
              <div className={styles.mobile__content_header_title_container}>
                <div className={styles.mobile__content_header_row_container}>
                  <div className={styles.mobile__content_header_row_test_image}>
                    {/* biome-ignore lint: */}
                    <ShowIf condition={(cart.custom_detail as any)?.test_id && (cart.custom_detail as any)?.test_id === "fertility-couple"}>
                      <img src="/assets/il-test-couple-fertility.webp" alt="activity" />
                    </ShowIf>
                    {/* biome-ignore lint: */}
                    <ShowIf condition={(cart.custom_detail as any)?.test_id && (cart.custom_detail as any)?.test_id === "fertility-comprehensive"}>
                      <img src="/assets/il-test-comprehensive-fertility.webp" alt="activity" />
                    </ShowIf>
                    {/* biome-ignore lint: */}
                    <ShowIf condition={(cart.custom_detail as any)?.test_id && (cart.custom_detail as any)?.test_id === "fertility-basic"}>
                      <img src="/assets/il-test-basic-fertility.webp" alt="activity" />
                    </ShowIf>
                    {/* biome-ignore lint: */}
                    <ShowIf condition={(cart.custom_detail as any)?.test_id && (cart.custom_detail as any)?.test_id === "meonopause-basic"}>
                      <img src="/assets/il-test-basic-meonopause.webp" alt="activity" />
                    </ShowIf>
                    {/* biome-ignore lint: */}
                    <ShowIf condition={(cart.custom_detail as any)?.test_id && (cart.custom_detail as any)?.test_id === "menopause-comprehensive"}>
                      <img src="/assets/il-test-comprehensive-menopause.webp" alt="activity" />
                    </ShowIf>
                    <ShowIf
                      condition={
                        // biome-ignore lint:
                        (!cart.custom_detail as any)?.test_id ||
                        !["fertility-couple", "fertility-comprehensive", "fertility-basic", "menopause-basic", "menopause-comprehensive"].includes(
                          // biome-ignore lint:
                          (cart.custom_detail as any)?.test_id,
                        )
                      }
                    >
                      <img src="/Zora-Health-Sq-Orange-150x150.png" alt="activity" />
                    </ShowIf>
                  </div>
                  <div className={styles.mobile__content_header_container}>
                    <div className={styles.mobile__content_header_title}>
                      {/* biome-ignore lint: */}
                      {(cart.custom_detail as any)?.test ?? "Test Order"}
                    </div>
                    <div className={styles.mobile__content_header_subtitle}>
                      <CalendarFoldIcon size={16} /> Valid till{" "}
                      {moment(cart.paid_at || cart.checked_out_at)
                        .add(90, "days")
                        .format("D MMM yyyy")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.mobile__content_card_content}>
              <div className={styles.space_my_4} />
              <div className={styles.mobile__content_card_content_row_title}>What Happens next</div>
              <div className={styles.space_my_2} />
              <div className={styles.mobile__content_card_content_row_detail}>
                📅 Schedule Appointment – Check your email or SMS for a link to book your clinic visit at a time that works best for you.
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
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_card_content}>
              <div className={styles.mobile__content_card_title}>Test Purchase Policies</div>

              <div className={styles.mobile__content_card_title}>Test Validity</div>
              <div className={styles.mobile__content_card_product_name}>
                Appointments for health services purchased online must be scheduled and fulfilled within three (3) months from the date of purchase.
                Failure to do so may result in the forfeiture of the service, with no eligibility for a refund.
              </div>

              <div className={styles.space_my_4} />
              <div className={styles.mobile__content_card_title}>Cancellation and Refund Policy</div>
              <div className={styles.mobile__content_card_product_name}>
                Zora Health does not accept cancellations or refunds except under the following circumstances:
                <ul>
                  <li>The patient is medically unable to complete the service.</li>
                  <li>System errors result in duplicate orders or order errors.</li>
                  <li>Zora Health is unable to provide the purchased service.</li>
                  <li>Cancellation requests must be made within 7 days of purchase and at least 3 days before the scheduled appointment.</li>
                  <li>Once the service has commenced, cancellations or refunds will not be allowed except in special cases.</li>
                  <li>Cancellations due to a change of mind are not permitted.</li>
                </ul>
              </div>
              <div className={styles.space_my_4} />
              <div className={styles.mobile__content_card_title}>Disclaimers</div>
              <div className={styles.mobile__content_card_product_name}>
                Appointments for health services purchased online must be scheduled and fulfilled within three (3) months from the date of purchase.
                Failure to do so may result in the forfeiture of the service, with no eligibility for a refund.
                <ul>
                  <li>
                    These clinical tests, treatments or services are conducted by Zora Health’s partner clinics. Clients acknowledge that Zora Health
                    operates as a separate entity from its partner clinics and healthcare providers.
                  </li>
                  <li>
                    Zora Health does not provide medical advice or diagnoses, including any communications through its Care Advocates or other
                    representatives.
                  </li>
                  <li>
                    Any medical advice or diagnosis given by partner clinics is the sole responsibility of those clinics and does not constitute
                    advice or diagnosis from Zora Health.
                  </li>
                  <li>Zora Health is not liable for any medical advice, diagnoses, or treatments provided by its partner clinics.</li>
                  <li>
                    Registration fees, medication orders, and additional investigations may incur additional charges according to the clinic's
                    prevailing rates.
                  </li>
                  <li>
                    Appointment timings may vary or be rescheduled at the discretion of the partner clinic due to emergencies such as last-minute
                    deliveries or surgeries. We apologise for any inconvenience caused in such instances.
                  </li>
                </ul>
              </div>
            </div>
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

export default ActivityTestDetail;
