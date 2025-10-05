import * as Checkbox from "@radix-ui/react-checkbox";
import * as Dialog from "@radix-ui/react-dialog";
import { CheckIcon as RadixCheckIcon } from "@radix-ui/react-icons";
import * as Progress from "@radix-ui/react-progress";
import { Elements, ElementsConsumer, PaymentElement } from "@stripe/react-stripe-js";
import { format } from "date-fns";
import { ArrowLeft, CheckIcon, ChevronRight, CreditCardIcon, XIcon } from "lucide-react";
import moment from "moment";
import type { FC } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/common/button";
import { CardIcon } from "@/components/common/card-icon";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";
import { type CardBrand, MembershipName } from "@/types";

import { reasons } from "./common";
import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = (props) => {
  const {
    navigate,
    membershipPlaceholder,
    membershipCancellationPlaceholder,
    showReactivationModal,
    setShowReactivationModal,
    handleCloseCancellationModal,
    membership,
    message,
    showCancellationModal,
    cancellationModalPage,
    setShowCancellationModal,
    setCancellationModalPage,
    handleToggleReason,
    handleInputFeedback,
    isLoading,
    handleCancelPlan,
    handleReactivatePlan,
    paymentMethod,
    showAddPaymentMethodModal,
    setShowAddPaymentMethodModal,
    handleShowAddPaymentMethodModal,
    stripePromise,
    handleAddCard,
    pausedMembership,
    remainingMembershipDays,
    handleResumeMembership,
    subscription,
  } = props;

  return (
    <>
      <div className={styles.membership_mobile__content}>
        <div className={styles.membership_mobile__header}>
          <Link to={"/account"}>
            <ArrowLeft />
          </Link>
          <p className={styles.membership_mobile__plan__header}>Membership</p>
        </div>

        <div className={styles.space_mt_5} />

        <ShowIf condition={!!membership.pausedMembership && membership.membershipName !== MembershipName.CORPORATE}>
          <div className={styles.space_mt_10} />
          <div className={styles.membership_mobile__resume_banner_container}>
            <div className={styles.membership_mobile__resume_banner_left_column}>
              <div className={styles.membership_mobile__resume_banner_title}>
                Your <ShowIf condition={membership.pausedMembership?.membershipName === "FULL"}>All Access Plan</ShowIf>
                <ShowIf condition={membership.pausedMembership?.membershipName === "SINGLE"}>Single Access Plan</ShowIf> is paused
              </div>
              <ShowIf condition={remainingMembershipDays > 0}>
                <p className={styles.membership_mobile__resume_banner_subtitle}>{remainingMembershipDays} day(s) left</p>
              </ShowIf>
              <div className={styles.space_mt_2} />
              <p className={styles.membership_mobile__resume_banner_caption}>Resume your membership to continue enjoying your benefits.</p>
            </div>
            <div className={styles.membership_mobile__resume_banner_right_column}>
              <Button className={styles.membership_mobile__resume_banner_button} onClick={handleResumeMembership} disabled={isLoading}>
                Resume Membership
              </Button>
            </div>
          </div>
          <div className={styles.space_mt_10} />
        </ShowIf>
        <div className={styles.space_mt_5} />

        <div className={styles.membership_mobile__content__column}>
          <div className={styles.membership_mobile__content__left_column}>
            <div className={styles.membership_mobile__plan}>
              <ShowIf condition={membership.isFreeTrial && !!subscription.free_trial_started_at && !!subscription.free_trial_ended_at}>
                <div className={styles.membership_mobile__plan__freeTrial}>
                  <span>Free Trial - {moment(membership.endDate).diff(moment(), "days")} Days Left</span>
                </div>
                <div className={styles.space_mt_2} />
              </ShowIf>
              <p className={styles.membership_mobile__plan__title}>
                <ShowIf condition={membership.membershipName === MembershipName.FULL}>All Access</ShowIf>
                <ShowIf condition={membership.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
                <ShowIf condition={membership.membershipName === MembershipName.CORPORATE}>Corporate Plan</ShowIf>
                <ShowIf condition={membership.membershipName === MembershipName.BASIC}>Basic Access</ShowIf>
              </p>
              <div className={styles.space_mt_2} />
              <div className={styles.membership_mobile__plan__benefits}>
                <ShowIf condition={membership.membershipName === MembershipName.BASIC}>
                  <div className={styles.membership_mobile__plan__benefit}>
                    <CheckIcon className={styles.membership_mobile__plan__benefit__icon} />
                    <p className={styles.membership_mobile__plan__benefit__item}>Access to Shop</p>
                  </div>
                </ShowIf>
                <ShowIf condition={membership.membershipName !== MembershipName.BASIC}>
                  {allAccessBenefits.map((benefit) => (
                    <div key={benefit} className={styles.membership_mobile__plan__benefit}>
                      <CheckIcon className={styles.membership_mobile__plan__benefit__icon} />
                      <p className={styles.membership_mobile__plan__benefit__item}>{benefit}</p>
                    </div>
                  ))}
                </ShowIf>
              </div>

              {/* <hr className={styles.divider} />
              <div className={styles.membership_mobile__plan__detailed_benefit}>
                <p className={styles.membership_mobile__plan__detailed_benefit__name}>Chosen Learn Pillar</p>
                <p className={styles.membership_mobile__plan__detailed_benefit__detail}>Female Wellness & Hormonal Health</p>
              </div> */}
              {/* 
              <hr className={styles.divider} />
              <div className={styles.membership_mobile__plan__detailed_benefit}>
                <p className={styles.membership_mobile__plan__detailed_benefit__name}>Care Navigator Call Credits</p>
                <p className={styles.membership_mobile__plan__detailed_benefit__detail}>1 Credit Left</p>
              </div> */}

              <ShowIf condition={!membership.cancelDate && !!membership.endDate}>
                <hr className={styles.divider} />
                <div className={styles.membership_mobile__plan__payment}>
                  <p className={styles.membership_mobile__plan__payment__collection}>
                    Next Payment: {moment(membership.endDate ?? new Date()).format("D MMM yyyy")}
                  </p>
                  <div className={styles.membership_mobile__plan__payment__detail}>
                    <CardIcon brand={membership.paymentMethodBrand as CardBrand} className={styles.membership_mobile__plan__payment__detail__brand} />
                    <div className={styles.membership_mobile__plan__payment__detail__digits}>**** {membership.paymentMethodLastDigits}</div>
                  </div>
                </div>
              </ShowIf>

              <ShowIf condition={!!membership.cancelDate && !!membership.endDate}>
                <hr className={styles.divider} />
                <div className={styles.membership_mobile__plan__payment}>
                  <p className={styles.membership_mobile__plan__payment__collection}>
                    Membership ends {moment(membership.endDate ?? new Date()).format("D MMM yyyy")}
                  </p>
                  <ShowIf condition={paymentMethod.paymentMethods.length > 0}>
                    <p className={styles.membership_mobile__plan__payment__collection__detail}>
                      Keep your membership active and enjoy uninterrupted access to your benefits
                    </p>
                    <Button size="lg" className={styles.membership_mobile__plan__reactivation} onClick={() => setShowReactivationModal(true)}>
                      Re-Activate Membership
                    </Button>
                  </ShowIf>
                  <ShowIf condition={paymentMethod.paymentMethods.length === 0}>
                    <p className={styles.membership_mobile__plan__payment__collection__detail}>
                      Your membership is set to expire as no payment method is added. Please update your payment details.
                    </p>
                    <Button size="lg" className={styles.membership_mobile__plan__add_payment_method} onClick={handleShowAddPaymentMethodModal}>
                      <CreditCardIcon className={styles.membership_mobile__plan__add_payment_method_icon} />
                      <span className={styles.membership_mobile__plan__add_payment_method_label}>Add Payment Method</span>
                    </Button>
                    <p className={styles.membership_mobile__plan__add_payment_method_caption}>
                      No charges will be made until the end of your current cycle.
                    </p>
                  </ShowIf>
                </div>
              </ShowIf>
            </div>
            <ShowIf condition={!!message}>
              <div className={styles.membership_mobile__success_message_container}>
                <div className={styles.membership_mobile__success_message_icon_container}>
                  <CheckIcon className={styles.membership_mobile__success_message_icon} />
                </div>
                <div className={styles.membership_mobile__success_message_text}>{message}</div>
              </div>
            </ShowIf>
          </div>
          <ShowIf condition={membership.membershipName !== MembershipName.CORPORATE && !membership.cancelDate}>
            <div className={styles.membership_mobile__action}>
              <p>Manage Membership</p>
              <div className={styles.space_mt_3} />
              <ShowIf condition={paymentMethod.paymentMethods.length > 0 && membership.membershipName !== MembershipName.BASIC}>
                <hr className={styles.divider_0} />
                <div className={styles.space_mt_3} />
                <button type="button" className={styles.membership_mobile__action__cancel} onClick={() => setShowCancellationModal(true)}>
                  <span className={styles.membership_mobile__action__label}>Cancel Membership</span> <ChevronRight size={16} />
                </button>
                <hr className={styles.divider_0} />
              </ShowIf>
              <div className={styles.space_mt_3} />

              <button
                type="button"
                disabled={!!membership.cancelDate}
                className={membership.cancelDate ? styles.membership_mobile__action__cancel_disabled : styles.membership_mobile__action__cancel}
                onClick={() => navigate("/membership/upgrade")}
              >
                <span className={membership.cancelDate ? styles.membership_mobile__action__label_disabled : styles.membership_mobile__action__label}>
                  Upgrade Membership
                </span>{" "}
                <ChevronRight size={16} />
              </button>
            </div>
          </ShowIf>

          <ShowIf
            condition={
              membership.membershipName === MembershipName.CORPORATE &&
              ["FULL", "SINGLE"].includes(pausedMembership?.data?.membership_name as MembershipName)
            }
          >
            <div className={styles.membership_mobile__action_corporate}>
              <p>Manage Paid Membership</p>
              <div className={styles.space_mt_3} />
              <p className={styles.membership_mobile__action_corporate_text}>You have a paid plan that has been paused.</p>
              <div className={styles.space_mt_3} />
              <p className={styles.membership_mobile__action_corporate_paused_membership_caption}>PAID PLAN</p>
              <p className={styles.membership_mobile__action_corporate_paused_membership}>
                <ShowIf condition={pausedMembership?.data?.membership_name === "FULL"}>All Access Plan</ShowIf>
                <ShowIf condition={pausedMembership?.data?.membership_name === "Single"}>Single Access Plan</ShowIf>
              </p>
              <ShowIf condition={remainingMembershipDays > 0}>
                <p className={styles.membership_mobile__action_corporate_paused_date}>{remainingMembershipDays} day(s) left</p>
              </ShowIf>
              {/* <div className={styles.space_mt_3} />
              <div className={styles.membership_mobile__action_corporate_switch_container}>
                <p className={styles.membership_mobile__action_corporate_switch_text}>
                  Automatically resume All Access Plan after Corporate Plan ends
                </p>
                <Switch.Root
                  className={styles.membership_mobile__action_corporate_switch_root}
                  id="membership-resumption-preference"
                  checked={membershipResumptionPreference?.data?.is_automatic}
                  disabled={isLoading}
                  onClick={toggleUserMembershipResumptionPreference}
                >
                  <Switch.Thumb className={styles.membership_mobile__action_corporate_switch_thumb} />
                </Switch.Root>
              </div> */}
            </div>
          </ShowIf>
        </div>
      </div>

      <Dialog.Root open={showCancellationModal}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className={styles.membership_mobile__modal}>
            <div className={styles.membership_mobile__modal_content}>
              <div className={styles.membership_mobile__modal_header}>
                <button type="button" className={styles.membership_mobile__modal_header_close} onClick={handleCloseCancellationModal}>
                  <XIcon />
                </button>
              </div>

              <div className={styles.membership_mobile__modal_body}>
                <div className={styles.membership_mobile__modal_progress}>
                  <Progress.Root className={styles.membership_mobile__modal_progress_root} value={(100 * Math.floor(cancellationModalPage + 1)) / 3}>
                    <Progress.Indicator
                      className={styles.membership_mobile__modal_progress_indicator}
                      style={{
                        transform: `translateX(-${100 - (100 * Math.floor(cancellationModalPage + 1)) / 3}%)`,
                      }}
                    />
                  </Progress.Root>

                  <div className={styles.membership_mobile__modal_progress_step}>Step {Math.floor(cancellationModalPage + 1)} of 3</div>
                </div>

                <div className={styles.space_mt_4} />
                <div className={styles.membership_mobile__modal_header_title}>Cancel Membership</div>

                <div className={styles.space_mt_2} />
                <ShowIf condition={cancellationModalPage === 0}>
                  <div className={styles.membership_mobile__modal_caption}>Current Plan</div>
                  <div className={styles.membership_mobile__modal_plan_name}>
                    <ShowIf condition={membership.membershipName === MembershipName.FULL}>All Access</ShowIf>
                    <ShowIf condition={membership.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
                  </div>
                  <div className={styles.membership_mobile__modal_plan_price}>
                    {(membershipPlaceholder.totalPriceCurrency ?? "").toUpperCase()}
                    {((membershipPlaceholder.totalPriceAmount || 0) / 100.0).toFixed(2)} per year
                  </div>
                  <hr className={styles.divider} />
                  <div className={styles.membership_mobile__modal_notice_1}>
                    Your plan will be canceled, but it will remain active until the end of your billing period on{" "}
                    {moment(membership.endDate ?? new Date()).format("D MMM yyyy")}.
                  </div>
                  <div className={styles.membership_mobile__modal_notice_2}>If you change your mind, you may re-activate the membership.</div>

                  <div className={styles.membership_mobile__modal_action}>
                    <Button
                      size="lg"
                      variant="outlined"
                      className={styles.membership_mobile__modal_keep_action}
                      onClick={handleCloseCancellationModal}
                    >
                      Keep My Plan
                    </Button>
                    <Button size="lg" className={styles.membership_mobile__modal_cancel_action} onClick={() => setCancellationModalPage(1)}>
                      Cancel Plan
                    </Button>
                  </div>
                </ShowIf>
                <ShowIf condition={cancellationModalPage === 1}>
                  <div className={styles.membership_mobile__modal_title}>Why are you leaving?</div>
                  <div className={styles.membership_mobile__modal_subtitle}>Tell us why you're leaving and we'll do our best to fix it</div>
                  {reasons.map((reason) => {
                    return (
                      <div
                        key={reason.value}
                        className={
                          membershipCancellationPlaceholder.reasons.includes(reason.value)
                            ? styles.membership_mobile__checkbox_container_selected
                            : styles.membership_mobile__checkbox_container
                        }
                        onClick={() => handleToggleReason(reason.value)}
                      >
                        <Checkbox.Root
                          value={reason.value}
                          checked={membershipCancellationPlaceholder.reasons.includes(reason.value)}
                          className={
                            membershipCancellationPlaceholder.reasons.includes(reason.value)
                              ? styles.membership_mobile__checkbox_root_selected
                              : styles.membership_mobile__checkbox_root
                          }
                          onClick={() => handleToggleReason(reason.value)}
                        >
                          <Checkbox.Indicator className={styles.membership_mobile__checkbox_indicator}>
                            <RadixCheckIcon className={styles.membership_mobile__checkbox_indicator_icon} />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <div className={styles.membership_mobile__checkbox_label}>{reason.label}</div>
                      </div>
                    );
                  })}

                  <div className={styles.membership_mobile__modal_action}>
                    <Button
                      size="lg"
                      variant="outlined"
                      className={styles.membership_mobile__modal_keep_action}
                      onClick={handleCloseCancellationModal}
                    >
                      Keep My Plan
                    </Button>
                    <Button
                      size="lg"
                      className={styles.membership_mobile__modal_cancel_action}
                      onClick={() => {
                        if (reasons.some(() => membershipCancellationPlaceholder.reasons.includes("other"))) {
                          setCancellationModalPage(1.5);
                        } else {
                          setCancellationModalPage(2);
                        }
                      }}
                    >
                      Continue
                    </Button>
                  </div>
                </ShowIf>
                <ShowIf condition={cancellationModalPage === 1.5}>
                  <div className={styles.membership_mobile__modal_title}>Your Thoughts Matter</div>
                  <div className={styles.membership_mobile__modal_subtitle}>
                    We're sorry to see you go. Is there anything we could have done better to keep you here?
                  </div>
                  <textarea
                    value={membershipCancellationPlaceholder.feedback}
                    maxLength={300}
                    className={styles.membership_mobile__modal_text_input}
                    onChange={handleInputFeedback}
                  />

                  <div className={styles.membership_mobile__modal_action}>
                    <Button
                      size="lg"
                      variant="outlined"
                      className={styles.membership_mobile__modal_keep_action}
                      onClick={handleCloseCancellationModal}
                    >
                      Keep My Plan
                    </Button>
                    <Button size="lg" className={styles.membership_mobile__modal_cancel_action} onClick={() => setCancellationModalPage(2)}>
                      Continue
                    </Button>
                  </div>
                </ShowIf>
                <ShowIf condition={cancellationModalPage === 2}>
                  <div className={styles.membership_mobile__modal_title}>We're sorry to see you go</div>
                  <div className={styles.membership_mobile__modal_subtitle}>You'll lose access to:</div>
                  <div className={styles.membership_mobile__modal_plan_benefit_container}>
                    <CheckIcon className={styles.membership_mobile__modal_plan_benefit_icon} />
                    <div className={styles.membership_mobile__modal_plan_benefit_name}>Access to Shop</div>
                  </div>
                  <div className={styles.membership_mobile__modal_plan_benefit_container}>
                    <CheckIcon className={styles.membership_mobile__modal_plan_benefit_icon} />
                    <div className={styles.membership_mobile__modal_plan_benefit_name}>Access to Learn</div>
                  </div>
                  <div className={styles.membership_mobile__modal_plan_benefit_container}>
                    <CheckIcon className={styles.membership_mobile__modal_plan_benefit_icon} />
                    <div className={styles.membership_mobile__modal_plan_benefit_name}>Access to Care</div>
                  </div>
                  <div className={styles.membership_mobile__modal_notice_1}>
                    You’ll lose access to your plan benefits after {moment(membership.endDate ?? new Date()).format("D MMM yyyy")}.
                  </div>
                  <div className={styles.space_mt_2} />
                  <div className={styles.membership_mobile__modal_action}>
                    <Button
                      size="lg"
                      variant="outlined"
                      className={styles.membership_mobile__modal_keep_action}
                      onClick={handleCloseCancellationModal}
                    >
                      Keep My Plan
                    </Button>
                    <Button size="lg" className={styles.membership_mobile__modal_cancel_action} onClick={handleCancelPlan} disabled={isLoading}>
                      Confirm Cancellation
                    </Button>
                  </div>
                </ShowIf>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={showReactivationModal}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className={styles.membership_mobile__modal}>
            <div className={styles.membership_mobile__modal_content}>
              <div className={styles.membership_mobile__modal_header}>
                <button type="button" className={styles.membership_mobile__modal_header_close} onClick={() => setShowReactivationModal(false)}>
                  <XIcon />
                </button>
              </div>
              <hr className={styles.divider} />
              <div className={styles.space_mt_4} />
              <div className={styles.membership_mobile__modal_header_title}>Re-Activate Membership</div>
              <div className={styles.membership_mobile__modal_body}>
                <ShowIf condition={cancellationModalPage === 0}>
                  <div className={styles.membership_mobile__modal_caption}>Current Plan</div>
                  <div className={styles.membership_mobile__modal_plan_name}>
                    <ShowIf condition={membership.membershipName === MembershipName.FULL}>All Access</ShowIf>
                    <ShowIf condition={membership.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
                  </div>
                  <div className={styles.membership_mobile__modal_plan_price}>
                    {(membershipPlaceholder.totalPriceCurrency ?? "").toUpperCase()}
                    {((membershipPlaceholder.totalPriceAmount || 0) / 100.0).toFixed(2)} per year
                  </div>
                  <hr className={styles.divider} />
                  <div className={styles.membership_mobile__modal_notice_1}>
                    By re-activating your membership, your plan will be automatically renewed every year on{" "}
                    {format(membership.endDate ?? new Date(), "d MMMM")}, unless you cancel.
                  </div>
                  <div className={styles.membership_mobile__modal_notice_2}>
                    Alternatively, you may upgrade your membership plan through the “Memberships” tab on the profile menu. When upgrading, the cost of
                    the new plan will be prorated based on the remaining duration of your current plan.
                  </div>

                  <div className={styles.membership_mobile__modal_action}>
                    <Button
                      size="lg"
                      variant="outlined"
                      className={styles.membership_mobile__modal_keep_action}
                      onClick={() => setShowReactivationModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button size="lg" className={styles.membership_mobile__modal_cancel_action} onClick={handleReactivatePlan} disabled={isLoading}>
                      Re-Activate Plan
                    </Button>
                  </div>
                </ShowIf>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={showAddPaymentMethodModal}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className={styles.membership_mobile__modal}>
            <Elements
              stripe={stripePromise}
              options={{
                clientSecret: membershipPlaceholder.clientSecret || "",
              }}
            >
              <ElementsConsumer>
                {({ stripe, elements }) => {
                  return (
                    <form onSubmit={handleAddCard(stripe, elements)}>
                      <div className={styles.membership_mobile__modal_content}>
                        <div className={styles.membership_mobile__modal_header}>
                          <button
                            type="button"
                            className={styles.membership_mobile__modal_header_close}
                            onClick={() => setShowAddPaymentMethodModal(false)}
                          >
                            <XIcon />
                          </button>
                        </div>
                        <hr className={styles.divider} />
                        <div className={styles.space_mt_4} />
                        <div className={styles.membership_mobile__modal_header_title}>Add payment method</div>
                        <div className={styles.space_mt_4} />
                        <div className={styles.membership_mobile__modal_body}>
                          <PaymentElement />
                          <div className={styles.space_mt_20} />
                          <div className={styles.space_mt_4} />
                          <div className={styles.membership_mobile__modal_action}>
                            <Button
                              size="lg"
                              variant="outlined"
                              className={styles.membership_mobile__modal_keep_action}
                              onClick={() => setShowAddPaymentMethodModal(false)}
                            >
                              Cancel
                            </Button>
                            <Button size="lg" className={styles.membership_mobile__modal_cancel_action} disabled={isLoading}>
                              Add card
                            </Button>
                          </div>
                        </div>
                      </div>
                    </form>
                  );
                }}
              </ElementsConsumer>
            </Elements>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};

export default ContentMobile;
