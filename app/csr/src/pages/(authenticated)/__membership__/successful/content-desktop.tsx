import { format } from "date-fns";
import { CheckIcon, X } from "lucide-react";
import moment from "moment";
import type { FC } from "react";
import Confetti from "react-confetti-boom";
import Lottie from "react-lottie";

import confettiLottie from "@/assets/checkout/confetti.json";
import zoraLogo from "@/assets/login/zora-logo.webp";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";
import { MembershipName } from "@/types";

import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentDesktop: FC<ContentProps> = (props) => {
  const { membership, user, membershipPlaceholder, isFreeTrial, navigate, setMembershipPlaceholder } = props;

  return (
    <div className={styles.membership_successful_desktop__container}>
      <div className={styles.membership_successful_desktop__logo}>
        <img src={zoraLogo} alt="zora logo" />
      </div>
      <ShowIf condition={!isFreeTrial}>
        <div className={styles.membership_successful_desktop__header}>
          <X
            onClick={() => {
              setMembershipPlaceholder({
                membershipName: MembershipName.BASIC,
                chosenPillars: [],
                paymentMethodId: null,
                couponCode: null,
                isCouponCodeValid: null,
                clientSecret: null,
                orderId: null,
                subscriptionId: null,
                couponId: null,
                promotionId: null,
                totalPriceAmount: null,
                totalPriceCurrency: null,
                subTotalPriceAmount: null,
                subTotalPriceCurrency: null,
                discountPriceAmount: null,
                discountPriceCurrency: null,
                applyFreeTrial: false,
                priceId: "",
                lookupKey: "",
              });
              navigate("/membership/current");
            }}
            className={styles.membership_successful_desktop__close}
          />
          <div className={styles.membership_successful_desktop__title}>Membership Upgraded!</div>
        </div>
        <div className={styles.membership_successful_desktop__subtitle}>
          We have sent your membership confirmation details to <b>{user.email}</b>
        </div>
        <div className={styles.membership_successful_desktop__column}>
          <div className={styles.membership_successful_desktop__left_column}>
            <div className={styles.membership_successful_desktop__card}>
              <div className={styles.membership_successful_desktop__card_title}>Confirmation Details</div>
              <div className={styles.membership_successful_desktop__confirmation_details_metadata}>Confirmation ID: {membership.subscriptionId}</div>
              <div className={styles.membership_successful_desktop__confirmation_details_metadata}>
                Confirmation Date: {moment(membership.startDate ?? new Date()).format("D MMM yyyy")}
              </div>

              <div className={styles.membership_successful_desktop__confirmation_details_row}>
                <div className={styles.membership_successful_desktop__confirmation_details_row_title}>Membership Details</div>
                <div className={styles.membership_successful_desktop__confirmation_details_row_detail}>
                  <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Membership Plan</div>
                  <div className={styles.membership_successful_desktop__confirmation_details_plan_name}>
                    <ShowIf condition={membership.membershipName === MembershipName.FULL}>All Access</ShowIf>
                    <ShowIf condition={membership.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
                  </div>
                  <div className={styles.membership_successful_desktop__confirmation_details_plan_period}>(Annual Membership)</div>
                  <div className={styles.space_mt_4} />
                  <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Membership Benefits</div>
                  {allAccessBenefits.map((benefit) => (
                    <div key={benefit} className={styles.membership_successful_desktop__confirmation_details_benefit_row}>
                      <CheckIcon className={styles.membership_successful_desktop__confirmation_details_benefit_icon} />
                      <div className={styles.membership_successful_desktop__confirmation_details_benefit_name}>{benefit}</div>
                    </div>
                  ))}
                  {/* <div className={styles.space_mt_4} />
                <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Chosen Learn Pillar</div>
                <div className={styles.membership_successful_desktop__confirmation_details_row_text}>Female Wellness & Hormonal Health</div> */}
                </div>
              </div>
              <div className={styles.membership_successful_desktop__confirmation_details_row}>
                <div className={styles.membership_successful_desktop__confirmation_details_row_title}>Payment Details</div>
                <div className={styles.membership_successful_desktop__confirmation_details_row_detail}>
                  <div className={styles.membership_successful_desktop}>
                    <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Payment Method</div>
                    <div className={styles.membership_successful_desktop__confirmation_details_row_text}>
                      Credit Card ({membership.paymentMethodLastDigits})
                    </div>
                  </div>
                  <div className={styles.space_mt_4} />
                  <div className={styles.membership_successful_desktop}>
                    <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Payment Date</div>
                    <div className={styles.membership_successful_desktop__confirmation_details_row_text}>
                      {moment(membership.startDate ?? new Date()).format("D MMM yyyy, HH:mm:ss zz")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.membership_successful_desktop__right_column}>
            <div className={styles.membership_successful_desktop__card}>
              <div className={styles.membership_successful_desktop__card_title}>Price Details</div>
              <div className={styles.membership_successful_desktop__price_details_plan_row}>
                <div className={styles.membership_successful_desktop__price_details_plan_name}>
                  <ShowIf condition={membership.membershipName === MembershipName.FULL}>All Access</ShowIf>
                  <ShowIf condition={membership.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
                </div>
                <div className={styles.membership_successful_desktop__price_details_plan_price}>
                  {(membershipPlaceholder.totalPriceCurrency ?? "").toUpperCase()}
                  {((membershipPlaceholder.totalPriceAmount || 0) / 100.0).toFixed(2)}
                </div>
              </div>
              <div className={styles.membership_successful_desktop__price_details_plan_period}>(Annual Membership)</div>

              <ShowIf condition={(membershipPlaceholder.discountPriceAmount ?? 0) > 0}>
                <div className={styles.space_mt_4} />
                <div className={styles.membership_successful_desktop__price_details_plan_row}>
                  <div className={styles.membership_successful_desktop__price_details_plan_name}>{membershipPlaceholder.couponId}</div>
                  <div className={styles.membership_successful_desktop__price_details_plan_price}>
                    -{(membershipPlaceholder.discountPriceCurrency ?? "").toUpperCase()}
                    {((membershipPlaceholder.discountPriceAmount || 0) / 100.0).toFixed(2)}
                  </div>
                </div>
              </ShowIf>
              <hr className={styles.divider} />
              <div className={styles.membership_successful_desktop__price_details_plan_row}>
                <div className={styles.membership_successful_desktop__price_details_plan_total}>Total</div>

                <div className={styles.membership_successful_desktop__price_details_plan_total_price}>
                  {(membershipPlaceholder.totalPriceCurrency ?? "").toUpperCase()}
                  {(((membershipPlaceholder.totalPriceAmount || 0) - (membershipPlaceholder.discountPriceAmount || 0)) / 100.0).toFixed(2)}
                </div>
              </div>
            </div>
            <div className={styles.membership_successful_desktop__card}>
              <div className={styles.membership_successful_desktop__card_title}>Membership Policy</div>
              <div className={styles.space_mt_4} />
              {/* <div className={styles.membership_successful_desktop}>
              <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Changing Membership Plan</div>
              <div className={styles.membership_successful_desktop__confirmation_details_row_text}>
                You may upgrade your current membership plan at any time through the “Memberships” tab on the profile menu. When upgrading, the cost
                of the new plan will be prorated based on the remaining duration of your current plan.
              </div>
            </div> */}
              <div className={styles.space_mt_6} />
              <div className={styles.membership_successful_desktop}>
                <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Renewal</div>
                <div className={styles.membership_successful_desktop__confirmation_details_row_text}>
                  You membership will automatically renew every year on {format(membership.startDate ?? new Date(), "d MMMM")}, unless you cancel.
                </div>
              </div>

              <div className={styles.space_mt_6} />
              <div className={styles.membership_successful_desktop}>
                <div className={styles.membership_successful_desktop__confirmation_details_row_subtitle}>Transfers and Refunds</div>
                <div className={styles.membership_successful_desktop__confirmation_details_row_text}>
                  All membership fees are non-transferable and non-refundable.
                </div>
              </div>
            </div>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={isFreeTrial}>
        <div className={styles.membership_successful_desktop__welcome_container}>
          <Lottie
            options={{
              loop: false,
              autoplay: true,
              animationData: confettiLottie,
              rendererSettings: {
                preserveAspectRatio: "xMidYMid slice",
              },
            }}
            height={300}
            width={300}
          />
          <Confetti />
          <div className={styles.membership_successful_desktop__welcome_title}>Free Trial Activated! Welcome to Zora</div>
          <div className={styles.membership_successful_desktop__welcome_subtitle}>
            The journey to better health starts now. Enjoy unlimited access. Explore, learn, and take charge of your well-being.
          </div>
        </div>
      </ShowIf>
    </div>
  );
};

export default ContentDesktop;
