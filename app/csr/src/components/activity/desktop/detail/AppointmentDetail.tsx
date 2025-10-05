import clsx from "clsx";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { startCase } from "lodash-es";
import { ArrowLeft, CalendarClock, CalendarX, CopyIcon, NotebookPen, X } from "lucide-react";
import moment from "moment";
import { type FC, useState } from "react";
import Modal from "react-modal";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";

import type { ActivityDetailProps } from "../../interface";
import styles from "./styles.module.scss";

countries.registerLocale(enLocale);

export const ActivityAppointmentDetail: FC<ActivityDetailProps> = (props) => {
  const { cart, handleCopy, shop, appointmentDetail } = props;

  const [showModal, setShowModal] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  let currency = cart?.currency || "sgd";
  currency = convertISOCurrencyToSymbol(currency);

  return (
    <div className={styles.desktop}>
      <Modal
        isOpen={showModal}
        style={{
          overlay: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          },
          content: {
            width: "fit-content",
            height: "fit-content",
            position: "static",
            borderRadius: "8px",
          },
        }}
      >
        <div className={clsx(styles.desktop__modal, styles.modal)}>
          <div className={styles.modal__header}>
            <span>Manage Appointment</span>
            <X onClick={() => setShowModal(false)} />
          </div>
          <div className={styles.modal__items}>
            <div onClick={() => navigate(`/activity/${id}/edit`)} className={styles.modal__item}>
              <NotebookPen />
              <span>Update Details</span>
            </div>
            <ShowIf condition={!!(appointmentDetail.count_reschedule !== undefined && appointmentDetail.count_reschedule < 2)}>
              <div onClick={() => navigate(`/activity/${id}/reschedule`)} className={styles.modal__item}>
                <CalendarClock />
                <span>Reschedule Appointment</span>
              </div>
            </ShowIf>

            <div onClick={() => navigate(`/activity/${id}/cancel`)} className={styles.modal__item}>
              <CalendarX />
              <span>Cancel Appointment</span>
            </div>
          </div>
        </div>
      </Modal>
      <div className={styles.desktop__title}>
        <ArrowLeft onClick={() => navigate("/activity")} className={styles.desktop__back} />
        <span>Appointment Details</span>
      </div>
      <div className={styles.desktop__container}>
        <div className={styles.desktop__content}>
          <div className={styles.desktop__content_card}>
            <div className={styles.desktop__content_header}>
              <div className={styles.desktop__content_header_title_container}>
                <div className={styles.desktop__content_header_row_container}>
                  <CalendarClock className={styles.desktop__content_calendar_icon} />
                  <div>
                    <div
                      className={clsx(
                        styles.desktop__content_header_smaller_title,
                        appointmentDetail.status === "CANCELED" && styles.desktop__canceled,
                      )}
                    >
                      {moment(appointmentDetail.start_date_time).format("ddd, D MMMM YYYY")}
                    </div>

                    <div
                      className={clsx(styles.desktop__content_header_subtitle, appointmentDetail.status === "CANCELED" && styles.desktop__canceled)}
                    >
                      {moment(appointmentDetail.start_date_time).format("h:mm")} - {moment(appointmentDetail.end_date_time).format("h:mma")}
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.desktop__content_header_title_container}>
                <div className={styles.desktop__content_header_row_container} style={{ justifyContent: "flex-end" }}>
                  <ShowIf condition={appointmentDetail.status !== "CANCELED"}>
                    <div>
                      <div className={styles.desktop__content_header_row_container}>
                        <button
                          onClick={() => window.open(appointmentDetail.video_url, "_blank")}
                          type="button"
                          className={styles.desktop__content_header_join_meeting_button}
                        >
                          Join With Google Meet
                        </button>
                        <Button
                          onClick={() => handleCopy(appointmentDetail.video_url || "")}
                          className={styles.desktop__content_header_copy_meeting_button}
                          variant="ghost"
                        >
                          <CopyIcon className={styles.desktop__content_header_copy_meeting_icon} />
                        </Button>
                      </div>
                      <div className={styles.desktop__content_header_subtitle}>{appointmentDetail.video_url}</div>
                    </div>
                  </ShowIf>
                  <ShowIf condition={appointmentDetail.status === "CANCELED"}>
                    <div className={styles.desktop__content_header_row_container__cancelled}>Appointment Cancelled</div>
                  </ShowIf>
                </div>
              </div>
            </div>
            <div className={styles.desktop__content_card_content}>
              <div className={styles.desktop__content_card_content_row_bigger_title}>Personal Information</div>
              <div className={styles.space_my_2} />

              <div style={{ display: "flex", flexDirection: "row" }}>
                <div style={{ flex: "1" }}>
                  <div className={styles.desktop__content_card_content_row_title}>Gender</div>
                  <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.gender}</div>
                </div>
                <div style={{ flex: "1" }}>
                  <div className={styles.desktop__content_card_content_row_title}>Age</div>
                  <div className={styles.desktop__content_card_content_row_detail}>
                    {moment().diff(moment(appointmentDetail.date_of_birth), "years")}
                  </div>
                </div>
              </div>
              <div className={styles.space_my_4} />

              <div className={styles.desktop__content_card_content_row_title}>Relationship Status</div>
              <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.relationship_status}</div>
              <div className={styles.space_my_4} />

              <div className={styles.desktop__content_card_content_row_title}>Where You’re Currently Located</div>
              <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.current_location}</div>
              <div className={styles.space_my_4} />

              <hr style={{ borderColor: "#E4E8F2", backgroundColor: "#E4E8F2", border: "none", height: "1px" }} />
              <div className={styles.space_my_4} />

              <div className={styles.desktop__content_card_content_row_bigger_title}>Treatment Journey</div>
              <div className={styles.space_my_2} />

              <div className={styles.desktop__content_card_content_row_title}>Treatment</div>
              <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.focus_area}</div>
              <div className={styles.space_my_4} />

              <div className={styles.desktop__content_card_content_row_title}>When You Plan to Seek Treatment</div>
              <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.treatment_date_plan}</div>
              <div className={styles.space_my_4} />

              <div className={styles.desktop__content_card_content_row_title}>Where You Plan to Get Treatment</div>
              <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.past_locations}</div>
              <div className={styles.space_my_4} />

              <div className={styles.desktop__content_card_content_row_title}>Additional Information</div>
              <div className={styles.desktop__content_card_content_row_detail}>{appointmentDetail.information}</div>
              <div className={styles.space_my_4} />
              <ShowIf condition={appointmentDetail.status !== "CANCELED"}>
                <Button className={styles.desktop__content_manage_appointment_button} variant="outlined" onClick={() => setShowModal(true)}>
                  Manage Appointment
                </Button>
              </ShowIf>
            </div>
          </div>
          <div className={styles.desktop__content_card}>
            <div className={styles.desktop__content_card_content}>
              <div className={styles.desktop__content_card_title}>Payment Details</div>
              <div className={styles.desktop__content_card_product_container}>
                {cart.products.map((product) => (
                  <div key={product.id} className={styles.desktop__content_card_product_box}>
                    <div className={styles.desktop__content_card_product_details}>
                      <div className={styles.desktop__content_card_product_name}>Video Call with Care Navigator</div>
                      <div className={styles.desktop__content_card_product_pricing}>
                        <ShowIf condition={product.discount > 0}>
                          <div className={styles.desktop__content_card_product_original_price}>
                            {currency}
                            {formatMoney((product.original_price ?? 0) / 100, shop.shopPolicy)}
                          </div>
                        </ShowIf>
                        <div className={styles.desktop__content_card_product_final_price}>
                          {currency}
                          {formatMoney((product.final_price ?? 0) / 100, shop.shopPolicy)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className={styles.desktop__content_card_product_divider} />
                <div className={styles.desktop__content_card_footer}>
                  <div className={styles.desktop__content_card_footer_total_title}>Total</div>
                  <div className={styles.desktop__content_card_footer_total}>
                    <div className={styles.desktop__content_card_footer_price}>
                      {currency}
                      {formatMoney(cart.amount_cents / 100, shop.shopPolicy)}
                    </div>
                    <ShowIf condition={cart.discount_cents > 0}>
                      <div className={styles.desktop__content_card_footer_saved_price}>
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
        <div className={styles.desktop__sidebar}>
          <div className={styles.desktop__sidebar_card}>
            <div className={styles.desktop__sidebar_title}>Transaction Details</div>
            <div className={styles.desktop__sidebar_col}>
              <div className={styles.desktop__sidebar_row}>
                <div className={styles.desktop__sidebar_row_name}>Order ID</div>
                <div className={styles.desktop__sidebar_row_value}>
                  <div className={styles.desktop__sidebar_order_id_container}>
                    <div className={styles.desktop__sidebar_order_id}>#{cart.id}</div>
                    <div className={styles.desktop__sidebar_order_id_copy}>
                      <CopyIcon
                        className={styles.desktop__sidebar_order_id_copy_icon}
                        onClick={() => {
                          handleCopy(cart.id);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <ShowIf condition={cart.amount_cents > 0}>
                <div className={styles.desktop__sidebar_row}>
                  <div className={styles.desktop__sidebar_row_name}>Paid By</div>
                  <div className={styles.desktop__sidebar_row_value}>
                    {startCase(cart.payment_method)}
                    {cart.payment_method === "card" ? ` (${cart.last_4_digits})` : null}
                  </div>
                </div>
              </ShowIf>
              <ShowIf condition={!!cart.checked_out_at}>
                <div className={styles.desktop__sidebar_row}>
                  <div className={styles.desktop__sidebar_row_name}>Order Date</div>
                  <div className={styles.desktop__sidebar_row_value}>{moment(cart.checked_out_at).format("D MMM yyyy, HH:mm:ss")}</div>
                </div>
              </ShowIf>
              <ShowIf condition={!!cart.paid_at}>
                <div className={styles.desktop__sidebar_row}>
                  <div className={styles.desktop__sidebar_row_name}>Payment Date</div>
                  <div className={styles.desktop__sidebar_row_value}>{moment(cart.paid_at).format("D MMM yyyy, HH:mm:ss")}</div>
                </div>
              </ShowIf>
            </div>
            {/* <Button className={styles.desktop__sidebar_button} variant="outlined">
              Download Invoice
            </Button> */}
          </div>
          <div className={styles.space_mt_0_5} />
          <div className={styles.desktop__sidebar_card}>
            <div className={styles.desktop__sidebar_title}>Booking Policies</div>
            <div className={styles.desktop__content_card_content_row_title}>Rescheduling</div>
            <div className={styles.desktop__content_card_content_row_detail}>
              Appointments can be rescheduled up to <strong>48 hours</strong> before the scheduled time.
              <div className={styles.space_my_2} />
              You may only reschedule your appointment 2 times.
            </div>

            <div className={styles.space_my_4} />
            <div className={styles.desktop__content_card_content_row_title}>No Refunds on Cancellations</div>
            <div className={styles.desktop__content_card_content_row_detail}>Please note that appointment cancellations are non-refundable.</div>
          </div>
          <div className={styles.space_mt_0_5} />
          <div className={styles.desktop__sidebar_card}>
            <div className={styles.desktop__sidebar_title}>Need Help?</div>
            <div className={styles.desktop__sidebar_help_caption}>
              If you are facing any issues with your order, you may contact us at{" "}
              <a className={styles.desktop__sidebar_help_link} href="mailto:hello@zorahealth.co">
                hello@zorahealth.co
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityAppointmentDetail;
