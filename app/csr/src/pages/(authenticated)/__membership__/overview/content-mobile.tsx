import { isNil } from "lodash-es";
import { ArrowLeft } from "lucide-react";
import type { FC } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { MembershipName } from "@/types";

import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = (props) => {
  const { onInputPromoCode, onContinue, isLoading, isCheckingCoupon, onCheckCoupon, membershipPlaceholder } = props;
  const navigate = useNavigate();

  return (
    <>
      <div className={styles.membership_upgrade_overview_mobile__navbar}>
        <ArrowLeft onClick={() => navigate("/membership/upgrade")} className={styles.membership_upgrade_overview_mobile__back} />
        <div className={styles.membership_upgrade_overview_mobile__navbar_name}>Checkout</div>
      </div>
      <div className={styles.membership_upgrade_overview_mobile__content}>
        <div className={styles.membership_upgrade_overview_mobile__plan}>
          <div className={styles.membership_upgrade_overview_mobile__plan_header}>Membership Upgrade</div>
          <div className={styles.space_mt_4} />
          <div className={styles.membership_upgrade_overview_mobile__plan_card}>
            <div className={styles.membership_upgrade_overview_mobile__plan_first_row}>
              <div className={styles.membership_upgrade_overview_mobile__plan_name}>
                <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.BASIC}>Basic Access</ShowIf>
                <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
                <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL}>All Access</ShowIf>
              </div>
              <div className={styles.membership_upgrade_overview_mobile__plan_price}>
                {membershipPlaceholder.subTotalPriceCurrency?.toUpperCase()} {((membershipPlaceholder.subTotalPriceAmount || 0) / 100.0).toFixed(2)}
              </div>
            </div>

            <div className={styles.membership_upgrade_overview_mobile__plan_period}>(Annual Membership)</div>
            {/* <div className={styles.membership_upgrade_overview_mobile__plan_pillars}>Learn Pillar: Female Wellness & Hormonal Health</div> */}
          </div>
        </div>
        <div className={styles.gray_gap} />

        <div className={styles.membership_upgrade_overview_mobile__promo}>
          <div className={styles.membership_upgrade_overview_mobile__promo_header}>Have a promo code?</div>
          <div className={styles.space_mt_4} />
          <div className={styles.membership_upgrade_overview_mobile__promo_group}>
            <input
              type="text"
              placeholder="Enter promo code"
              className={styles.membership_upgrade_overview_mobile__promo_input}
              onChange={onInputPromoCode}
              value={membershipPlaceholder.couponCode ?? ""}
            />

            <button
              type="button"
              className={
                isCheckingCoupon
                  ? styles.membership_upgrade_overview_mobile__promo_button_disabled
                  : styles.membership_upgrade_overview_mobile__promo_button
              }
              onClick={onCheckCoupon}
              disabled={isCheckingCoupon}
            >
              Apply
            </button>
          </div>
          <ShowIf condition={!isNil(membershipPlaceholder.isCouponCodeValid) && !membershipPlaceholder.isCouponCodeValid}>
            <div className={styles.membership_upgrade_overview_mobile__promo_error}>Promo code is invalid.</div>
          </ShowIf>
          <ShowIf condition={!isNil(membershipPlaceholder.isCouponCodeValid) && membershipPlaceholder.isCouponCodeValid}>
            <div className={styles.membership_upgrade_overview_desktop__promo_message}>Promo code "{membershipPlaceholder.couponId}" applied.</div>
          </ShowIf>
        </div>

        <div className={styles.gray_gap} />
        <div className={styles.membership_upgrade_overview_mobile__price_details}>
          <div className={styles.membership_upgrade_overview_mobile__price_details_header}>Price Details</div>
          <div className={styles.membership_upgrade_overview_mobile__price_details_first_row}>
            <div className={styles.membership_upgrade_overview_mobile__price_details_plan_name}>
              <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.BASIC}>Basic Access</ShowIf>
              <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.SINGLE}>Single Access</ShowIf>
              <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL}>All Access</ShowIf>
            </div>
            <div className={styles.membership_upgrade_overview_mobile__price_details_plan_price}>
              {membershipPlaceholder.subTotalPriceCurrency?.toUpperCase()}
              {((membershipPlaceholder.subTotalPriceAmount || 0) / 100.0).toFixed(2)}
            </div>
          </div>
          <div className={styles.membership_upgrade_overview_mobile__price_details_plan_period}>(Annual Membership)</div>

          <hr className={styles.divider} />
          <div className={styles.membership_upgrade_overview_mobile__price_details_subtotal}>
            <div className={styles.membership_upgrade_overview_mobile__price_details_subtotal_label}>Subtotal</div>
            <div className={styles.membership_upgrade_overview_mobile__price_details_subtotal_value}>
              {membershipPlaceholder.subTotalPriceCurrency?.toUpperCase()}
              {((membershipPlaceholder.subTotalPriceAmount || 0) / 100.0).toFixed(2)}
            </div>
          </div>
          <ShowIf condition={!!membershipPlaceholder.discountPriceAmount && membershipPlaceholder.discountPriceAmount > 0}>
            <div className={styles.membership_upgrade_overview_mobile__price_details_promo}>
              <div className={styles.membership_upgrade_overview_mobile__price_details_promo_label}>{membershipPlaceholder.couponId}</div>
              <div className={styles.membership_upgrade_overview_mobile__price_details_promo_value}>
                -{membershipPlaceholder.discountPriceCurrency?.toUpperCase()}
                {((membershipPlaceholder.discountPriceAmount || 0) / 100.0).toFixed(2)}
              </div>
            </div>
          </ShowIf>
          <div className={styles.membership_upgrade_overview_mobile__price_details_total}>
            <div className={styles.membership_upgrade_overview_mobile__price_details_total_label}>Total</div>
            <div className={styles.membership_upgrade_overview_mobile__price_details_total_value}>
              {membershipPlaceholder.totalPriceCurrency?.toUpperCase()}
              {((membershipPlaceholder.totalPriceAmount || 0) / 100.0).toFixed(2)}
            </div>
          </div>
        </div>

        <div className={styles.membership_upgrade_overview_mobile__payment_action}>
          <Button
            size="lg"
            className={
              isLoading
                ? styles.membership_upgrade_overview_mobile__payment_button_disabled
                : styles.membership_upgrade_overview_mobile__payment_button
            }
            onClick={onContinue}
          >
            Continue to Payment
          </Button>
        </div>
      </div>
    </>
  );
};

export default ContentMobile;
