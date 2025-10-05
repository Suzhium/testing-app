import clsx from "clsx";
import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";

import ShowIf from "../show-if";
import styles from "./verify.module.scss";

interface verifyProps {
  otpValue: string;
  setOtpValue: (otp: string) => void;
  onSubmitOtp: () => void;
  onResendOtp: () => void;
  email: string;
}

export default function Verify({ otpValue, setOtpValue, onSubmitOtp, onResendOtp, email }: verifyProps) {
  const [countDown, setCountDown] = useState<number>(60);

  useEffect(() => {
    countDown > 0 && setTimeout(() => setCountDown(countDown - 1), 1000);
  }, [countDown]);

  const resetCountDown = () => {
    setCountDown(60);
  };

  const handleResendOtp = async () => {
    onResendOtp();
    resetCountDown();
  };
  return (
    <div className={styles.verify}>
      <div className={styles.verify__container}>
        <span className={styles.verify__title}>Verify your email</span>
        <span className={styles.verify__description}>
          We have sent a 6-digit verification code to <span className={styles.verify__email}>{email}</span>
        </span>
        <div className={clsx(styles.verify__otp, styles.otp)}>
          <OtpInput
            containerStyle={styles.otp__container}
            inputStyle={styles.otp__input}
            value={otpValue}
            onChange={setOtpValue}
            numInputs={6}
            renderInput={(props) => <input {...props} />}
            inputType="number"
          />
        </div>
        <div className={styles.verify__buttons}>
          <button disabled={otpValue.length < 6} onClick={onSubmitOtp} type="button" className={styles.verify__verifyButton}>
            Verify
          </button>
          <button disabled={!!countDown} onClick={handleResendOtp} type="button" className={styles.verify__resendButton}>
            Resend Verification Code <ShowIf condition={!!countDown}>({countDown}s)</ShowIf>
          </button>
        </div>
      </div>
    </div>
  );
}
