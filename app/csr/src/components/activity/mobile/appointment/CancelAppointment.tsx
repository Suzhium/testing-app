import clsx from "clsx";
import { useAtom } from "jotai";
import { Calendar, Clock5, X } from "lucide-react";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";

import gmeets from "@/assets/care/google-meets.svg";
import zora from "@/assets/care/zora-round.svg";
import { appointmentFormAtom } from "@/atoms/appointment";

import styles from "./Cancel.module.scss";

export default function Cancel({ handleCancel }: { handleCancel: () => void }) {
  const [appointmentForm] = useAtom(appointmentFormAtom);

  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className={styles.cancel}>
      <div className={styles.cancel__header}>
        <X onClick={() => navigate(`/activity/${id}`)} className={styles.cancel__close} />
      </div>
      <div className={styles.cancel__content}>
        <span className={styles.cancel__title}>Cancel Appointment?</span>
        <div className={clsx(styles.cancel__detail, styles.detail)}>
          <img className={styles.detail__image} src={zora} alt="zora" />
          <div className={styles.detail__right}>
            <span className={styles.detail__videoCall}>Video Call with Care Navigator</span>
            <div className={styles.detail__items}>
              <div className={styles.detail__item}>
                <Calendar />
                <span>{moment(appointmentForm.start_date_time).format("ddd, D MMMM YYYY")}</span>
              </div>
              <div className={styles.detail__item}>
                <Clock5 />
                <span>
                  {moment(appointmentForm.start_date_time).format("h:mm")}- {moment(appointmentForm.end_date_time).format("h:mma")}
                </span>
              </div>
              <div className={styles.detail__item}>
                <img src={gmeets} alt="google meets" />
                <span>Google Meet</span>
              </div>
            </div>
          </div>
        </div>
        <span className={styles.cancel__text}>
          Are you sure you want to cancel? Please be aware that cancellations are final, and no refunds will be provided.
        </span>
        <span className={styles.cancel__text}>
          If you’d like to keep your appointment, simply go back to your details. Otherwise, confirm below to proceed.
        </span>
      </div>
      <div className={styles.cancel__footer}>
        <button onClick={handleCancel} type="button" className={styles.cancel__button}>
          Confirm Cancellation – No Refund
        </button>
      </div>
    </div>
  );
}
