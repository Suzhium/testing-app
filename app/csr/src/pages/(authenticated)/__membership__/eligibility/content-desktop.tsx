import { m } from "framer-motion";
import { ArrowRight, CheckIcon, X } from "lucide-react";
import moment from "moment";
import { type FC, Fragment } from "react";
import OtpInput from "react-otp-input";
import { Link } from "react-router-dom";

import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";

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
          <div className={styles.desktop__subtitle}>Enjoy exclusive Zora Health corporate benefits</div>
          <div className={styles.space_mt_1} />
          <div className={styles.desktop__body}>Enter your corporate email to verify eligibility and enjoy the benefits.</div>

          <form
            className={styles.desktop__email_form}
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmitEmail(event?.currentTarget?.email?.value, true);
            }}
          >
            <div className={styles.desktop__email_input_container}>
              <div className={styles.desktop__email_input_caption}>Corporate Email</div>
              <input className={styles.desktop__email_input} placeholder="Enter your email here" name="email" />
            </div>
            <span className={styles.desktop__email_error}>{errorMessage}</span>
            <Button className={styles.desktop__button} type="submit" disabled={isLoading}>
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
          <div className={styles.desktop__title}>Hang tight, we’re checking your email</div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.VERIFY_EMAIL}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>Hooray! You’re eligible to upgrade to Corporate.</div>
          <div className={styles.space_mt_4} />

          <div className={styles.desktop__body}>
            To proceed with the upgrade, verify your corporate email by entering the 6-digit verification code sent to{" "}
            <b>{upgradeCorporatePlaceholder.email}</b>.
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
              <Button className={styles.desktop__button} type="submit" disabled={isLoading || (upgradeCorporatePlaceholder.otp?.length || 0) < 6}>
                Verify
              </Button>
              <div className={styles.space_mt_3} />
              <Button
                className={styles.desktop__button_outlined}
                variant="outlined"
                disabled={isLoading || resendTimerCount > 0}
                onClick={() => handleSubmitEmail(upgradeCorporatePlaceholder.email)}
              >
                Resend verification code {resendTimerCount > 0 ? `(${resendTimerCount}s)` : ""}
              </Button>
            </div>
          </form>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.WRONG_EMAIL}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>We couldn't find a corporate plan associated with {upgradeCorporatePlaceholder.email}</div>
          <div className={styles.space_mt_4} />

          <div className={styles.desktop__body}>
            Check your email credentials or try another email. Alternatively, you may upgrade to other plans to enjoy similar benefits.
          </div>

          <div className={styles.space_mt_10} />

          <div className={styles.desktop__button_container}>
            <Button className={styles.desktop__button} type="submit" disabled={isLoading} onClick={goBackToInitialPage}>
              Check Another Email
            </Button>
            <div className={styles.space_mt_3} />
            <Button className={styles.desktop__button_outlined} variant="outlined" disabled={isLoading} onClick={goBackToUpgradePage}>
              Explore Other Plans
            </Button>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.USER_CONFIRMATION}>
        <div className={styles.desktop__container}>
          <div className={styles.desktop__title}>Upgrade Membership to Corporate</div>
          <div className={styles.space_mt_8} />

          <div className={styles.desktop__grid}>
            <div className={styles.desktop__card}>
              <div className={styles.desktop__card_title}>Shop Discounts</div>
              <div className={styles.desktop__card_row}>
                <div className={styles.desktop__card_before}>0% OFF</div>
                <ArrowRight className={styles.desktop__icon} />
                <div className={styles.desktop__card_after}>10% OFF</div>
              </div>
            </div>
            <div className={styles.desktop__card}>
              <div className={styles.desktop__card_title}>Learning Modules</div>
              <div className={styles.desktop__card_row}>
                <div className={styles.desktop__card_before}>Limited</div>
                <ArrowRight className={styles.desktop__icon} />
                <div className={styles.desktop__card_after}>All Access</div>
              </div>
            </div>
            <div className={styles.desktop__card}>
              <div className={styles.desktop__card_title}>Care Navigator Support</div>
              <div className={styles.desktop__card_row}>
                <div className={styles.desktop__card_before}>Limited</div>
                <ArrowRight className={styles.desktop__icon} />
                <div className={styles.desktop__card_after}>Unlimited</div>
              </div>
            </div>
          </div>

          <div className={styles.space_mt_5} />

          <Button className={styles.desktop__button} onClick={handleUpgradeToCorporate} disabled={isLoading}>
            Confirm Upgrade
          </Button>
          <div className={styles.space_mt_3} />
          <Button className={styles.desktop__button_outlined} variant="outlined" onClick={handleCancelUpgrade} disabled={isLoading}>
            Cancel Upgrade
          </Button>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.UPGRADED}>
        <div className={styles.desktop__container}>
          <Link to={"/membership/current"}>
            <X className={styles.desktop__close} />
          </Link>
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
                <div className={styles.desktop__grey_card_col_title}>Membership Plan</div>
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
