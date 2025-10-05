import clsx from "clsx";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckIcon, X } from "lucide-react";
import moment from "moment";
import { type FC, Fragment } from "react";
import OtpInput from "react-otp-input";
import { Link } from "react-router-dom";

import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";

import { CheckingStep, type ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = (props) => {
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
        <div className={styles.mobile__container}>
          <div className={styles.mobile__header}>
            <Link to="/membership/current">
              <ArrowLeft />
            </Link>
            <div className={styles.mobile__title}>Check Eligibility</div>
          </div>
          <div className={styles.space_mt_4} />
          <div className={styles.mobile__subtitle}>Enjoy exclusive Zora Health corporate benefits</div>
          <div className={styles.space_mt_1} />
          <div className={styles.mobile__body}>Enter your corporate email to verify eligibility and enjoy the benefits.</div>

          <form
            className={styles.mobile__email_form}
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmitEmail(event?.currentTarget?.email?.value, true);
            }}
          >
            <div className={styles.mobile__email_input_container}>
              <div className={styles.mobile__email_input_caption}>Corporate Email</div>
              <input className={styles.mobile__email_input} placeholder="Enter your email here" name="email" />
            </div>
            <span className={styles.mobile__email_error}>{errorMessage}</span>
            <div className={styles.mobile__button_container}>
              <Button className={styles.mobile__button} size="lg" type="submit" disabled={isLoading}>
                Check Email
              </Button>
            </div>
          </form>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.LOADING}>
        <div className={styles.mobile__loading_container}>
          <div className={styles.mobile__animation_container}>
            <m.div
              className={styles.mobile__circle}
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
              className={styles.mobile__circle}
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
              className={styles.mobile__circle}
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
              className={styles.mobile__circle}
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
          <div className={styles.mobile__checking}>Hang tight, we’re checking your email</div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.WRONG_EMAIL}>
        <div className={clsx(styles.mobile__container, styles.mobile__notFound)}>
          <ArrowLeft onClick={goBackToInitialPage} className={styles.mobile__notFound__back} />
          <div className={styles.mobile__notFound__title}>We couldn't find a corporate plan associated with {upgradeCorporatePlaceholder.email}</div>
          <div className={styles.space_mt_4} />

          <div className={styles.mobile__notFound__body}>
            Check your email credentials or try another email. Alternatively, you may upgrade to other plans to enjoy similar benefits.
          </div>

          <div className={styles.space_mt_10} />

          <div className={styles.mobile__button_container}>
            <Button className={styles.mobile__button} type="submit" disabled={isLoading} onClick={goBackToInitialPage}>
              Check Another Email
            </Button>
            <div className={styles.space_mt_3} />
            <Button className={styles.mobile__button_outlined} variant="outlined" disabled={isLoading} onClick={goBackToUpgradePage}>
              Explore Other Plans
            </Button>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.VERIFY_EMAIL}>
        <div className={styles.mobile__container}>
          <ArrowLeft className={styles.mobile__back} onClick={goBackToInitialPage} />
          <div className={styles.mobile__title}>Hooray! You’re eligible to upgrade to Corporate.</div>
          <div className={styles.space_mt_4} />

          <div className={styles.mobile__body}>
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
              containerStyle={styles.mobile__otp_container}
              inputStyle={styles.mobile__otp_input}
              onChange={onOtpInput}
              value={upgradeCorporatePlaceholder.otp || ""}
              numInputs={6}
              renderInput={(props) => <input {...props} />}
              inputType="number"
            />

            <div className={styles.mobile__button_container}>
              <Button
                className={styles.mobile__button}
                size="lg"
                type="submit"
                disabled={isLoading || (upgradeCorporatePlaceholder.otp?.length || 0) < 6}
              >
                Verify
              </Button>
              <div className={styles.space_mt_3} />
              <Button
                className={styles.mobile__button_outlined}
                variant="outlined"
                size="lg"
                disabled={isLoading || resendTimerCount > 0}
                onClick={() => handleSubmitEmail(upgradeCorporatePlaceholder.email)}
              >
                Resend verification code {resendTimerCount > 0 ? `(${resendTimerCount}s)` : ""}
              </Button>
            </div>
          </form>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.USER_CONFIRMATION}>
        <div className={styles.mobile__container}>
          <ArrowLeft className={styles.mobile__back} onClick={goBackToInitialPage} />
          <div className={styles.mobile__title}>Upgrade Membership</div>
          <div className={styles.space_mt_8} />

          <div className={styles.mobile__grid}>
            <div className={styles.mobile__card}>
              <div className={styles.mobile__card_title}>Shop Discounts</div>
              <div className={styles.mobile__card_row}>
                <div className={styles.mobile__card_before}>0% OFF</div>
                <ArrowRight className={styles.mobile__icon} />
                <div className={styles.mobile__card_after}>10% OFF</div>
              </div>
            </div>
            <div className={styles.mobile__card}>
              <div className={styles.mobile__card_title}>Learning Modules</div>
              <div className={styles.mobile__card_row}>
                <div className={styles.mobile__card_before}>Limited</div>
                <ArrowRight className={styles.mobile__icon} />
                <div className={styles.mobile__card_after}>All Access</div>
              </div>
            </div>
            <div className={styles.mobile__card}>
              <div className={styles.mobile__card_title}>Care Navigator Support</div>
              <div className={styles.mobile__card_row}>
                <div className={styles.mobile__card_before}>Limited</div>
                <ArrowRight className={styles.mobile__icon} />
                <div className={styles.mobile__card_after}>Unlimited</div>
              </div>
            </div>
          </div>

          <div className={styles.space_mt_5} />

          <div className={styles.mobile__button_container}>
            <Button className={styles.mobile__button} size="lg" onClick={handleUpgradeToCorporate} disabled={isLoading}>
              Confirm Upgrade
            </Button>
            <div className={styles.space_mt_3} />
            <Button className={styles.mobile__button_outlined} variant="outlined" size="lg" onClick={handleCancelUpgrade} disabled={isLoading}>
              Cancel Upgrade
            </Button>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={step === CheckingStep.UPGRADED}>
        <div className={styles.mobile__container}>
          <Link to={"/membership/current"} className={styles.mobile__back}>
            <X />
          </Link>
          <div className={styles.mobile__title}>Membership Upgraded!</div>
          <div className={styles.space_mt_4} />
          <div className={styles.mobile__body}>
            We have sent your membership confirmation details to <b>{upgradeCorporatePlaceholder.email}</b>.
          </div>
          <div className={styles.space_mt_8} />
          <div className={styles.mobile__grey_card}>
            <div className={styles.mobile__grey_card_title}>Confirmation Details</div>
            <div className={styles.mobile__grey_card_col_value}>Confirmation ID: {upgradeCorporatePlaceholder.credentialId}</div>
            <div className={styles.mobile__grey_card_col_value}>Confirmation Date: {moment(new Date()).format("D MMM yyyy")}</div>

            <div className={styles.space_mt_8} />
            <div className={styles.mobile__grey_card_row}>
              <div className={styles.mobile__grey_card_row_title}>Membership Details</div>
              <div className={styles.mobile__grey_card_col}>
                <div className={styles.mobile__grey_card_col_title}>Membership Plan</div>
                <div className={styles.mobile__grey_card_col_value}>Corporate</div>
                <div className={styles.space_mt_5} />

                <div className={styles.mobile__grey_card_col_title}>Membership Benefits</div>

                {allAccessBenefits.map((benefit) => (
                  <Fragment key={benefit}>
                    <div className={styles.space_mt_1_5} />
                    <div className={styles.mobile__grey_card_col_value}>
                      <CheckIcon className={styles.mobile__icon} />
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
