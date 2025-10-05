import clsx from "clsx";
import { startCase } from "lodash-es";
import { ArrowLeftIcon, CalendarClock, CalendarX, CopyIcon, NotebookPen, X } from "lucide-react";
import moment from "moment";
import { type FC, useState } from "react";
import { useParams } from "react-router-dom";

import GoogleMeetIcon from "@/assets/activity/google-meet.svg";
import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ActivityDetailProps } from "../../interface";
import styles from "./styles.module.scss";

export const ActivityAppointmentDetail: FC<ActivityDetailProps> = (props) => {
  const { navigate, cart, handleCopy, shop, appointmentDetail } = props;

  const [showSheet, setShowSheet] = useState(false);

  const { id } = useParams();

  let currency = cart?.currency || "sgd";
  currency = convertISOCurrencyToSymbol(currency);

  return (
    <div className={styles.mobile}>
      <ShowIf condition={showSheet}>
        <div className={styles.mobile__overlay} />
        <div className={clsx(styles.mobile__sheet, styles.sheet)}>
          <div className={styles.sheet__header}>
            <span>Manage Appointment</span>
            <X onClick={() => setShowSheet(false)} />
          </div>
          <div className={styles.sheet__items}>
            <div onClick={() => navigate(`/activity/${id}/edit`)} className={styles.sheet__item}>
              <NotebookPen />
              <span>Update Details</span>
            </div>
            <ShowIf condition={!!(appointmentDetail.count_reschedule !== undefined && appointmentDetail.count_reschedule < 2)}>
              <div onClick={() => navigate(`/activity/${id}/reschedule`)} className={styles.sheet__item}>
                <CalendarClock />
                <span>Reschedule Appointment</span>
              </div>
            </ShowIf>
            <div onClick={() => navigate(`/activity/${id}/cancel`)} className={styles.sheet__item}>
              <CalendarX />
              <span>Cancel Appointment</span>
            </div>
          </div>
        </div>
      </ShowIf>
      <div className={styles.mobile__header}>
        <button type="button" className={styles.mobile__header_button} onClick={() => navigate(-1)}>
          <ArrowLeftIcon className={styles.mobile__header_icon} />
        </button>
        <div className={styles.mobile__title}>Appointment Details</div>
      </div>
      <div className={styles.mobile__container}>
        <div className={styles.mobile__content}>
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_header}>
              <ShowIf condition={appointmentDetail.status === "CANCELED"}>
                <div className={styles.mobile__content_header_row_container__cancelled}>Appointment Cancelled</div>
              </ShowIf>
              <div className={styles.mobile__content_header_title_container}>
                <div className={styles.mobile__content_header_row_container}>
                  <CalendarClock className={styles.mobile__content_calendar_icon} />
                  <div>
                    <div
                      className={clsx(
                        styles.mobile__content_header_smaller_title,
                        appointmentDetail.status === "CANCELED" && styles.mobile__canceled,
                      )}
                    >
                      {moment(appointmentDetail.start_date_time).format("ddd, D MMMM YYYY")}
                    </div>
                    <div className={clsx(styles.mobile__content_header_subtitle, appointmentDetail.status === "CANCELED" && styles.mobile__canceled)}>
                      {moment(appointmentDetail.start_date_time).format("h:mm")} - {moment(appointmentDetail.end_date_time).format("h:mm")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.mobile__content_subheader}>
              <ShowIf condition={appointmentDetail.status !== "CANCELED"}>
                <div className={styles.mobile__content_header_title_container}>
                  <div className={styles.mobile__content_header_row_container}>
                    <img src={GoogleMeetIcon} className={styles.mobile__content_header_google_meet_icon} alt="google-meet-icon" />
                    <div style={{ width: "100%" }}>
                      <div className={styles.mobile__content_header_row_container}>
                        <button
                          onClick={() => window.open(appointmentDetail.video_url, "_blank")}
                          type="button"
                          className={styles.mobile__content_header_join_meeting_button}
                        >
                          Join With Google Meet
                        </button>
                        <Button
                          onClick={() => handleCopy(appointmentDetail.video_url || "")}
                          className={styles.mobile__content_header_copy_meeting_button}
                          variant="ghost"
                        >
                          <CopyIcon className={styles.mobile__content_header_copy_meeting_icon} />
                        </Button>
                      </div>
                      <div className={styles.mobile__content_header_subtitle}>{appointmentDetail.video_url}</div>
                    </div>
                  </div>
                </div>
              </ShowIf>
            </div>
            <div className={styles.mobile__content_card_content}>
              <div className={styles.mobile__content_card_content_row_bigger_title}>Personal Information</div>
              <div className={styles.space_my_2} />

              <div style={{ display: "flex", flexDirection: "row" }}>
                <div style={{ flex: "1" }}>
                  <div className={styles.mobile__content_card_content_row_title}>Gender</div>
                  <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.gender}</div>
                </div>
                <div style={{ flex: "1" }}>
                  <div className={styles.mobile__content_card_content_row_title}>Age</div>
                  <div className={styles.mobile__content_card_content_row_detail}>
                    {moment().diff(moment(appointmentDetail.date_of_birth), "years")}
                  </div>
                </div>
              </div>
              <div className={styles.space_my_4} />

              <div className={styles.mobile__content_card_content_row_title}>Relationship Status</div>
              <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.relationship_status}</div>
              <div className={styles.space_my_4} />

              <div className={styles.mobile__content_card_content_row_title}>Where You’re Currently Located</div>
              <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.current_location}</div>
              <div className={styles.space_my_4} />

              <hr style={{ borderColor: "#E4E8F2", backgroundColor: "#E4E8F2", border: "none", height: "1px" }} />
              <div className={styles.space_my_4} />

              <div className={styles.mobile__content_card_content_row_bigger_title}>Treatment Journey</div>
              <div className={styles.space_my_2} />

              <div className={styles.mobile__content_card_content_row_title}>Treatment</div>
              <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.focus_area}</div>
              <div className={styles.space_my_4} />

              <div className={styles.mobile__content_card_content_row_title}>When You Plan to Seek Treatment</div>
              <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.treatment_date_plan}</div>
              <div className={styles.space_my_4} />

              <div className={styles.mobile__content_card_content_row_title}>Where You Plan to Get Treatment</div>
              <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.past_locations}</div>
              <div className={styles.space_my_4} />

              <div className={styles.mobile__content_card_content_row_title}>Additional Information</div>
              <div className={styles.mobile__content_card_content_row_detail}>{appointmentDetail.information}</div>
              <div className={styles.space_my_4} />

              <ShowIf condition={appointmentDetail.status !== "CANCELED"}>
                <Button className={styles.mobile__content_manage_appointment_button} variant="outlined" onClick={() => setShowSheet(true)}>
                  Manage Appointment
                </Button>
              </ShowIf>
            </div>
          </div>
          <div className={styles.mobile__content_card}>
            <div className={styles.mobile__content_card_content}>
              <div className={styles.mobile__content_card_title}>Payment Details</div>
              <div className={styles.mobile__content_card_product_container}>
                {cart.products.map((product) => (
                  <div key={product.id} className={styles.mobile__content_card_product_box}>
                    <div className={styles.mobile__content_card_product_details}>
                      <div className={styles.mobile__content_card_product_name}>Video Call with Care Navigator</div>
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
            <div className={styles.mobile__sidebar_title}>Booking Policies</div>
            <div className={styles.mobile__content_card_content_row_title}>Rescheduling</div>
            <div className={styles.mobile__content_card_content_row_detail}>
              Appointments can be rescheduled up to <strong>48 hours</strong> before the scheduled time.
              <div className={styles.space_my_2} />
              You may only reschedule your appointment 2 times.
            </div>

            <div className={styles.space_my_4} />
            <div className={styles.mobile__content_card_content_row_title}>No Refunds on Cancellations</div>
            <div className={styles.mobile__content_card_content_row_detail}>Please note that appointment cancellations are non-refundable.</div>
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

export default ActivityAppointmentDetail;
