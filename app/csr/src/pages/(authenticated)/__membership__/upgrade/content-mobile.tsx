import clsx from "clsx";
import { ArrowLeft, CheckIcon } from "lucide-react";
import { type RefObject, forwardRef, useRef } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/common/button";
import ToggleSwitch from "@/components/common/toggle-switch";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import { MembershipName } from "@/types";

import type { ContentProps, MembershipCardProps } from "./interface";
import styles from "./styles.module.scss";

const MembershipCard = forwardRef<HTMLButtonElement, MembershipCardProps>((props, ref) => {
  const { isSelected, isRecommended, name, price, onSelect, isDisabled } = props;

  return (
    <button
      ref={ref}
      type="button"
      className={clsx(
        styles.membership_card_mobile,
        isSelected && name === MembershipName.CORPORATE && styles.membership_card_mobile__corporate,
        isSelected && styles.membership_card_mobile__selected,
        isRecommended && styles.membership_card_mobile__recommended,
      )}
      disabled={isDisabled}
      onClick={() => onSelect?.(name)}
    >
      <ShowIf condition={!!isRecommended}>
        <p className={styles.membership_card_mobile__recommended_notch}>Recommended</p>
      </ShowIf>
      <p
        className={clsx(
          styles.membership_card_mobile__header__name,
          name === MembershipName.CORPORATE && styles.membership_card_mobile__header__name__corporate,
        )}
      >
        <ShowIf condition={name === MembershipName.BASIC}>Standard</ShowIf>
        <ShowIf condition={name === MembershipName.SINGLE}>Single Access</ShowIf>
        <ShowIf condition={name === MembershipName.FULL}>All Access</ShowIf>
        <ShowIf condition={name === MembershipName.CORPORATE}>Corporate</ShowIf>
      </p>
      <p className={styles.membership_card_mobile__header__price}>
        {price}
        {name === MembershipName.FULL && <span> / year</span>}
      </p>
    </button>
  );
});

export const ContentMobile: React.FC<ContentProps> = (props) => {
  const { onContinue, onSelect, membershipPlaceholder, subscription, membership, isLoading, toggleFreeTrial } = props;
  const standardRef = useRef(null);
  const allAccessRef = useRef(null);
  const corporateRef = useRef(null);

  const fullPrice = subscription.prices.find((price) => price.lookupKey.includes(MembershipName.FULL));

  const executeScroll = (ref: RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <div className={styles.new_membership_mobile__content}>
      {/* Existing membership */}
      <div className={styles.new_membership_mobile__heading}>
        <Link to={"/account"}>
          <ArrowLeft />
        </Link>
        <span>Membership</span>
      </div>
      <div className={styles.space_mt_5} />
      <div className={styles.new_membership_mobile__plan__existing}>
        <div className={styles.new_membership_mobile__plan__existing__card}>
          <ShowIf condition={membership.membershipName === MembershipName.BASIC}>
            <p className={styles.new_membership_mobile__plan__existing__name}>Basic</p>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>Access to Shop</p>
            </div>
          </ShowIf>
          <ShowIf condition={membership.membershipName === MembershipName.SINGLE}>
            <p className={styles.new_membership_mobile__plan__existing__name}>Single Access</p>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>Access to Shop</p>
            </div>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>Access to Learn</p>
            </div>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>Access to Care</p>
            </div>
          </ShowIf>
          <ShowIf condition={membership.membershipName === MembershipName.FULL}>
            <p className={styles.new_membership_mobile__plan__existing__name}>All Access</p>
            {allAccessBenefits.map((benefit) => (
              <div key={benefit} className={styles.new_membership_mobile__plan__existing__benefit}>
                <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
                <p className={styles.new_membership_mobile__plan__existing__benefit__item}>{benefit}</p>
              </div>
            ))}
          </ShowIf>
          <ShowIf condition={membership.membershipName === MembershipName.CORPORATE}>
            <p className={styles.new_membership_mobile__plan__existing__name}>Corporate</p>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>Access to Shop</p>
            </div>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>All Access to Learning Modules</p>
            </div>
            <div className={styles.new_membership_mobile__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_mobile__plan__existing__benefit__icon} />
              <p className={styles.new_membership_mobile__plan__existing__benefit__item}>Unlimited Care Navigator Support</p>
            </div>
          </ShowIf>
        </div>
      </div>

      <div className={styles.space_mt_10} />

      {/* Membership plan*/}
      <p className={styles.new_membership_mobile__plan__header}>Explore Membership Plans</p>
      <div className={styles.space_mt_5} />

      <div className={styles.new_membership_mobile__plan__container}>
        <div className={styles.space_mr_1} />
        <MembershipCard
          ref={standardRef}
          isBasic
          isCurrent={membership.membershipName === MembershipName.BASIC}
          name={MembershipName.BASIC}
          price="FREE"
          discount="0%"
          pillarAccess="No Access"
          callCredit="0"
          chatPriority="Standard"
          isSelected={membershipPlaceholder.membershipName === MembershipName.BASIC}
          onSelect={(value) => {
            executeScroll(standardRef);
            onSelect?.(value);
          }}
          subscription={subscription}
        />
        <MembershipCard
          ref={allAccessRef}
          isCurrent={membership.membershipName === MembershipName.FULL}
          name={MembershipName.FULL}
          price={`${convertISOCurrencyToSymbol(fullPrice?.currency || "")}${((fullPrice?.unitAmount || 0) / 100.0).toFixed(2)}`}
          discount="10%"
          pillarAccess="All Pillars"
          callCredit="5"
          chatPriority="Priority"
          isSelected={membershipPlaceholder.membershipName === MembershipName.FULL}
          onSelect={(value) => {
            executeScroll(allAccessRef);
            onSelect?.(value);
          }}
          subscription={subscription}
        />
        <MembershipCard
          ref={corporateRef}
          isCurrent={membership.membershipName === MembershipName.CORPORATE}
          name={MembershipName.CORPORATE}
          price="Check Eligibility"
          discount="10%"
          pillarAccess="All Pillars"
          callCredit="5"
          chatPriority="Priority"
          onContinue={onContinue}
          isSelected={membershipPlaceholder.membershipName === MembershipName.CORPORATE}
          onSelect={(value) => {
            executeScroll(corporateRef);
            onSelect?.(value);
          }}
          subscription={subscription}
        />
        <div className={styles.space_mr_5} />
      </div>

      <div className={styles.space_mt_5} />
      <div className={styles.new_membership_mobile__plan__mobile_container}>
        <div className={styles.new_membership_mobile__plan__mobile_container__row}>
          <div className={styles.new_membership_mobile__plan__mobile_container__row__name}>Learning Modules</div>
          <div className={styles.new_membership_mobile__plan__mobile_container__row__value}>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.BASIC}>-</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.SINGLE}>Yes</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL}>All Access</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.CORPORATE}>All Acceess</ShowIf>
          </div>
        </div>
        <div className={styles.new_membership_mobile__plan__mobile_container__row}>
          <div className={styles.new_membership_mobile__plan__mobile_container__row__name}>Care Navigator Call</div>
          <div className={styles.new_membership_mobile__plan__mobile_container__row__value}>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.BASIC}>-</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.SINGLE}>-</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL}>2 Credits</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.CORPORATE}>Custom</ShowIf>
          </div>
        </div>
        <div className={styles.new_membership_mobile__plan__mobile_container__row}>
          <div className={styles.new_membership_mobile__plan__mobile_container__row__name}>Shop Discount</div>
          <div className={styles.new_membership_mobile__plan__mobile_container__row__value}>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.BASIC}>-</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.SINGLE}>-</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL}>-</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.CORPORATE}>Custom</ShowIf>
          </div>
        </div>
        <div className={styles.space_mt_20} />
      </div>

      <div className={styles.new_membership_mobile__plan__mobile_container__action__container}>
        <ShowIf
          condition={
            membershipPlaceholder.membershipName === MembershipName.FULL &&
            subscription.freeTrialAvailable &&
            membershipPlaceholder.membershipName !== MembershipName.FULL
          }
        >
          <div className={styles.new_membership_mobile__plan__mobile_container__action__freeTrial}>
            <ToggleSwitch toggleState={membershipPlaceholder.applyFreeTrial} onToggle={toggleFreeTrial} />
            <span>Not sure yet? Enable free trial</span>
          </div>
        </ShowIf>
        <Button
          className={clsx(
            styles.new_membership_mobile__plan__mobile_container__action__button,
            membershipPlaceholder.membershipName === MembershipName.CORPORATE &&
              styles.new_membership_mobile__plan__mobile_container__action__button__corporate,
          )}
          variant={
            membershipPlaceholder.membershipName === MembershipName.BASIC || membership.membershipName === membershipPlaceholder.membershipName
              ? "outlined"
              : "filled"
          }
          disabled={
            membershipPlaceholder.membershipName === MembershipName.BASIC ||
            membership.membershipName === membershipPlaceholder.membershipName ||
            membership.membershipName === MembershipName.CORPORATE ||
            isLoading
          }
          onClick={() => onContinue?.(membershipPlaceholder.membershipName ?? MembershipName.BASIC)}
        >
          <ShowIf condition={membershipPlaceholder.membershipName !== membership.membershipName}>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.BASIC}>Reset to Standard</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.SINGLE}>Upgrade to Single Access</ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL && !membershipPlaceholder.applyFreeTrial}>
              Upgrade to All Access
            </ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.FULL && !!membershipPlaceholder.applyFreeTrial}>
              Start {subscription.freeTrialDuration}-Day Free Trial
            </ShowIf>
            <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.CORPORATE}>Check Eligibility</ShowIf>
          </ShowIf>

          <ShowIf condition={membershipPlaceholder.membershipName === membership.membershipName}>Your Current Plan</ShowIf>
        </Button>
        <ShowIf condition={membershipPlaceholder.membershipName === MembershipName.CORPORATE}>
          <Link to={"/membership/upgrade/refer-employer"}>
            <button type="button" className={styles.new_membership_mobile__referButton}>
              Refer Employer
            </button>
          </Link>
        </ShowIf>
      </div>
    </div>
  );
};

export default ContentMobile;
