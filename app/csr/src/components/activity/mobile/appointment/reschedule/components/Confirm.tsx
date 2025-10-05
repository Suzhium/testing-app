import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, Calendar, Clock5, X } from "lucide-react";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";

import gmeets from "@/assets/care/google-meets.svg";
import zora from "@/assets/care/zora-round.svg";
import { appointmentFormAtom } from "@/atoms/appointment";

import styles from "./Confirm.module.scss";

export default function Confirm({
  handleSubmit,
  onChangeStep,
}: {
  handleSubmit: () => void;
  onChangeStep: () => void;
}) {
  const [appointmentForm] = useAtom(appointmentFormAtom);

  const navigate = useNavigate();
  const { id } = useParams();
  return (
    <div className={styles.confirm}>
      <div className={styles.confirm__header}>
        <ArrowLeft onClick={onChangeStep} className={styles.confirm__back} />
        <span className={styles.confirm__title}>Review and Confirm</span>
        <X onClick={() => navigate(`/activity/${id}`)} className={styles.confirm__close} />
      </div>
      <div className={styles.confirm__content}>
        <div className={clsx(styles.confirm__detail, styles.detail)}>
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
                  {moment(appointmentForm.start_date_time).format("h:mm")} -{" "}
                  {moment(appointmentForm.start_date_time).add(30, "minutes").format("h:mma")}
                </span>
              </div>
              <div className={styles.detail__item}>
                <img src={gmeets} alt="google meets" />
                <span>Google Meet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.confirm__footer}>
        <button onClick={handleSubmit} type="button" className={styles.confirm__button}>
          Confirm
        </button>
      </div>
    </div>
  );
}
