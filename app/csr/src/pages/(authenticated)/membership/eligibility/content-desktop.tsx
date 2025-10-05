import { m } from "framer-motion";
import { CheckIcon, X } from "lucide-react";
import moment from "moment";
import { type FC, Fragment } from "react";
import OtpInput from "react-otp-input";

import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";

import { env } from "@env";
import { CheckingStep, type ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentDesktop: FC<ContentProps> = (props) => {
  const {
    step,
    resendTimerCount,
    handleUpgradeToCorporate,
    handleCancelUpgrade,
    handleSubmitEmail,
    isLoading,
    upgradeCorporatePlaceholder,
    verifyOtp,
    onOtpInput,
    goBackToInitialPage,
    goBackToUpgradePage,
    errorMessage,
  } = props;

  return (
    <>
      <ShowIf condition={step === CheckingStep.EMAIL_CHECKING}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>Check Eligibility</div>
          <div className={styles.space_mt_4} />
          <div className={styles.desktop__subtitle}>Access exclusive benefits through your company</div>
          <div className={styles.space_mt_1} />
          <div className={styles.desktop__body}>Enter your work email to see if you're eligible for our corporate plan.</div>

          <form
            className={styles.desktop__email_form}
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmitEmail(event?.currentTarget?.email?.value, true);
            }}
          >
            <div className={styles.desktop__email_input_container}>
              <div className={styles.desktop__email_input_caption}>Work Email</div>
              <input className={styles.desktop__email_input} placeholder="Enter your email here" name="email" />
            </div>
            <span className={styles.desktop__email_error}>{errorMessage}</span>
            <Button variant="filled_b2b" className={styles.desktop__button} type="submit" disabled={isLoading}>
              Check Email
            </Button>
          </form>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.LOADING}>
        <div className={styles.desktop__loading_container}>
          <div className={styles.desktop__animation_container}>
            <m.div
              className={styles.desktop__circle}
              animate={{
                translateY: [0, -10, -20, -30, -20, -10, 0],
              }}
              transition={{
                duration: 1,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 0,
              }}
            />
            <m.div
              className={styles.desktop__circle}
              animate={{
                translateY: [-10, -20, -30, -20, -10, 0, -10],
              }}
              transition={{
                duration: 1,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 0,
              }}
            />
            <m.div
              className={styles.desktop__circle}
              animate={{
                translateY: [-20, -30, -20, -10, 0, -10, -20],
              }}
              transition={{
                duration: 1,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 0,
              }}
            />
            <m.div
              className={styles.desktop__circle}
              animate={{
                translateY: [-30, -20, -10, 0, -10, -20, -30],
              }}
              transition={{
                duration: 1,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 0,
              }}
            />
          </div>
          <div className={styles.desktop__title}>Hang tight, we’re verifying your email...</div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.VERIFY_EMAIL}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>Hooray! You're eligible for the corporate membership.</div>
          <div className={styles.space_mt_4} />

          <div className={styles.desktop__body}>
            To continue, please verify your email by entering the 6-digit code we've sent to <b>{upgradeCorporatePlaceholder.email}</b>.
          </div>

          <div className={styles.space_mt_20} />
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (isLoading) return;
              verifyOtp(upgradeCorporatePlaceholder.otp || "");
            }}
          >
            <OtpInput
              containerStyle={styles.desktop__otp_container}
              inputStyle={styles.desktop__otp_input}
              onChange={onOtpInput}
              value={upgradeCorporatePlaceholder.otp || ""}
              numInputs={6}
              renderInput={(props) => <input {...props} />}
            />

            <div className={styles.space_mt_20} />
            <div className={styles.desktop__button_container}>
              <Button
                variant="filled_b2b"
                className={styles.desktop__button}
                type="submit"
                disabled={isLoading || (upgradeCorporatePlaceholder.otp?.length || 0) < 6}
              >
                Verify
              </Button>
              <div className={styles.space_mt_3} />
              <Button
                className={styles.desktop__button_outlined}
                variant="outlined_b2b"
                disabled={isLoading || resendTimerCount > 0}
                onClick={() => handleSubmitEmail(upgradeCorporatePlaceholder.email)}
              >
                Resend Verification Code {resendTimerCount > 0 ? `(${resendTimerCount}s)` : ""}
              </Button>
            </div>
          </form>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.WRONG_EMAIL}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>We couldn’t find a corporate plan associated with {upgradeCorporatePlaceholder.email}</div>
          <div className={styles.space_mt_4} />

          <div className={styles.desktop__body}>
            Please double-check your email or try a different work email. If you're still facing difficulties, please reach out to hello@zorahealth.co
            for assistance.
          </div>

          <div className={styles.space_mt_10} />

          <div className={styles.desktop__button_container}>
            <Button variant="filled_b2b" className={styles.desktop__button} type="submit" disabled={isLoading} onClick={goBackToInitialPage}>
              Check Another Email
            </Button>
            <div className={styles.space_mt_3} />
            <Button className={styles.desktop__button_outlined} variant="outlined_b2b" disabled={isLoading} onClick={goBackToUpgradePage}>
              Go back
            </Button>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.USER_CONFIRMATION}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>Your Corporate Membership Is Ready!</div>
          <div className={styles.space_mt_4} />
          <div className={styles.desktop__body}>
            You're all set to enjoy exclusive benefits designed to
            <br />
            support your health and wellness journey.
          </div>

          <div className={styles.space_mt_8} />

          <div className={styles.desktop__grid}>
            <div className={styles.desktop__card}>
              <div className={styles.desktop__card_title}>Access to Learn</div>
              <div className={styles.space_mt_3} />
              <div className={styles.desktop__card_after}>All courses</div>
            </div>
            <div className={styles.desktop__card}>
              <div className={styles.desktop__card_title}>Care Navigator Calls</div>
              <div className={styles.space_mt_3} />
              <div className={styles.desktop__card_after}>Unlimited credits</div>
            </div>
          </div>

          <div className={styles.space_mt_2} />

          <Button variant="filled_b2b" className={styles.desktop__button} onClick={handleUpgradeToCorporate} disabled={isLoading}>
            Confirm Upgrade
          </Button>
          <div className={styles.space_mt_3} />
          <Button className={styles.desktop__button_outlined} variant="outlined_b2b" onClick={handleCancelUpgrade} disabled={isLoading}>
            Cancel Upgrade
          </Button>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.UPGRADED}>
        <div className={styles.desktop__container}>
          <a href={`${env.VITE_SSR_URL}/memberships`}>
            <X className={styles.desktop__close} />
          </a>
          <div className={styles.desktop__title}>Membership Upgraded!</div>
          <div className={styles.space_mt_4} />
          <div className={styles.desktop__body}>
            We have sent your membership confirmation details to <b>{upgradeCorporatePlaceholder.email}</b>.
          </div>
          <div className={styles.space_mt_8} />
          <div className={styles.desktop__grey_card}>
            <div className={styles.desktop__grey_card_title}>Confirmation Details</div>
            <div className={styles.desktop__grey_card_col_value}>Confirmation ID: {upgradeCorporatePlaceholder.credentialId}</div>
            <div className={styles.desktop__grey_card_col_value}>Confirmation Date: {moment(new Date()).format("D MMM yyyy")}</div>

            <div className={styles.space_mt_8} />
            <div className={styles.desktop__grey_card_row}>
              <div className={styles.desktop__grey_card_row_title}>Membership Details</div>
              <div className={styles.desktop__grey_card_col}>
                <div className={styles.desktop__grey_card_col_title}>Membership</div>
                <div className={styles.desktop__grey_card_col_value}>Corporate</div>
                <div className={styles.space_mt_5} />

                <div className={styles.desktop__grey_card_col_title}>Membership Benefits</div>
                {allAccessBenefits.map((benefit) => (
                  <Fragment key={benefit}>
                    <div className={styles.space_mt_1_5} />
                    <div className={styles.desktop__grey_card_col_value}>
                      <CheckIcon className={styles.desktop__icon} />
                      {benefit}
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ShowIf>
    </>
  );
};
