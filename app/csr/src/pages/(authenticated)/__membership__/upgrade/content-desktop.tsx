import clsx from "clsx";
import { CheckIcon } from "lucide-react";
import type { FC } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/common/button";
import ToggleSwitch from "@/components/common/toggle-switch";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import { cn } from "@/lib/utils";

import { MembershipName } from "@/types";

import type { ContentProps, MembershipCardProps } from "./interface";
import styles from "./styles.module.scss";

const MembershipCard: FC<MembershipCardProps> = (props) => {
  const {
    isRecommended,
    isCurrent,
    name,
    price,
    isBasic,
    onContinue,
    onSelect,
    isDisabled,
    freeTrialActivated,
    freeTrialAvailable,
    onToggleFreeTrial,
    subscription,
  } = props;
  return (
    <div className={cn(isRecommended ? styles.membership_card_desktop__recommended : styles.membership_card_desktop)}>
      <p
        className={clsx(
          styles.membership_card_desktop__header__name,
          name === MembershipName.CORPORATE && styles.membership_card_desktop__header__name__corporate,
        )}
      >
        <ShowIf condition={name === MembershipName.BASIC}>Standard</ShowIf>
        <ShowIf condition={name === MembershipName.SINGLE}>Single Access</ShowIf>
        <ShowIf condition={name === MembershipName.FULL}>All Access</ShowIf>
        <ShowIf condition={name === MembershipName.CORPORATE}>Corporate</ShowIf>
      </p>
      <p className={styles.membership_card_desktop__header__price}>
        {price}
        {name === MembershipName.FULL && <span>/year</span>}
      </p>
      <p className={styles.membership_card_desktop__header__description}>
        <ShowIf condition={name === MembershipName.BASIC}>Access the Shop without discounts and explore our platform at no cost.</ShowIf>
        <ShowIf condition={name === MembershipName.FULL}>Get exclusive benefits to support your health and wellness journey.</ShowIf>
        <ShowIf condition={name === MembershipName.CORPORATE}>
          Your company cares about your health and wellness. Enjoy exclusive access to resources designed just for you.
        </ShowIf>
      </p>
      <div className={styles.space_mt_5} />
      <div style={{ minHeight: 100, width: "100%" }}>
        <Button
          type="button"
          variant={isCurrent ? "outlined" : "filled"}
          onClick={() => {
            onSelect?.(name);
            onContinue?.(name);
          }}
          disabled={isCurrent || isBasic || isDisabled}
          style={{
            background: name === MembershipName.CORPORATE && !isCurrent ? "#415AA9" : "",
          }}
        >
          <ShowIf condition={!!isCurrent}>Your Current Plan</ShowIf>
          <ShowIf condition={!isCurrent}>
            <ShowIf condition={name === MembershipName.BASIC}>Reset to Standard</ShowIf>
            <ShowIf condition={name === MembershipName.FULL && !freeTrialActivated}>Upgrade Plan</ShowIf>
            <ShowIf condition={name === MembershipName.FULL && !!freeTrialActivated}>Start {subscription.freeTrialDuration}-Day Free Trial</ShowIf>
            <ShowIf condition={name === MembershipName.SINGLE}>Upgrade to Single Access</ShowIf>
            <ShowIf condition={name === MembershipName.CORPORATE}>Check Eligibility</ShowIf>
          </ShowIf>
        </Button>

        <ShowIf condition={name === MembershipName.CORPORATE}>
          <Link to={"/membership/upgrade/refer-employer"}>
            <button className={styles.membership_card_desktop__referEmployer} type="button">
              Refer Employer
            </button>
          </Link>
        </ShowIf>
        <ShowIf condition={name === MembershipName.FULL && !!freeTrialAvailable && !isCurrent}>
          <div className={styles.membership_card_desktop__freeTrial}>
            <ToggleSwitch toggleState={!!freeTrialActivated} onToggle={() => onToggleFreeTrial?.()} />
            <span>Not sure yet? Enable free trial</span>
          </div>
        </ShowIf>
      </div>
      <div className={styles.space_mt_5} />

      <div className={styles.membership_card_desktop__benefit}>
        <div className={styles.membership_card_desktop__benefit__name}>Learning Modules</div>
        <div className={styles.membership_card_desktop__benefit__detail}>
          <ShowIf condition={name === MembershipName.BASIC}>
            <span>-</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.FULL}>
            <span>All Access</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.CORPORATE}>
            <span>All Access</span>
          </ShowIf>
        </div>
      </div>
      <hr className={styles.divider} />

      <div className={styles.membership_card_desktop__benefit}>
        <div className={styles.membership_card_desktop__benefit__name}>Care Navigator Calls</div>
        <div className={styles.membership_card_desktop__benefit__detail}>
          <ShowIf condition={name === MembershipName.BASIC}>
            <span>-</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.SINGLE}>
            <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
            <span>Yes</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.FULL}>
            <span>2 Credits</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.CORPORATE}>
            <span>Custom</span>
          </ShowIf>
        </div>
      </div>
      <hr className={styles.divider} />

      <div className={styles.membership_card_desktop__benefit}>
        <div className={styles.membership_card_desktop__benefit__name}>Shop Discount</div>
        <div className={styles.membership_card_desktop__benefit__detail}>
          <ShowIf condition={name === MembershipName.BASIC}>
            <span>-</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.SINGLE}>
            <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
            <span>Yes</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.FULL}>
            <span>-</span>
          </ShowIf>
          <ShowIf condition={name === MembershipName.CORPORATE}>
            <span>Custom</span>
          </ShowIf>
        </div>
      </div>
    </div>
  );
};

export const ContentDesktop: FC<ContentProps> = (props) => {
  const { onContinue, onSelect, subscription, membership, isLoading, membershipPlaceholder, toggleFreeTrial } = props;

  const fullPrice = subscription.prices.find((price) => price.lookupKey.includes(MembershipName.FULL));

  return (
    <div className={styles.new_membership_desktop__content}>
      {/* Existing membership */}
      <p className={styles.new_membership_desktop__plan__header}>Membership</p>
      <div className={styles.space_mt_5} />
      <ShowIf condition={membership.membershipName === MembershipName.BASIC}>
        <div className={styles.new_membership_desktop__plan__existing}>
          <div className={styles.new_membership_desktop__plan__existing__card}>
            <p className={styles.new_membership_desktop__plan__existing__name}>Standard</p>
            <div className={styles.new_membership_desktop__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
              <p className={styles.new_membership_desktop__plan__existing__benefit__item}>Access to Shop</p>
            </div>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={membership.membershipName === MembershipName.FULL}>
        <div className={styles.new_membership_desktop__plan__existing}>
          <div className={styles.new_membership_desktop__plan__existing__card}>
            <p className={styles.new_membership_desktop__plan__existing__name}>All Access Plan</p>
            {allAccessBenefits.map((benefit) => (
              <div key={benefit} className={styles.new_membership_desktop__plan__existing__benefit}>
                <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
                <p className={styles.new_membership_desktop__plan__existing__benefit__item}>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={membership.membershipName === MembershipName.CORPORATE}>
        <div className={styles.new_membership_desktop__plan__existing}>
          <div className={styles.new_membership_desktop__plan__existing__card}>
            <p className={styles.new_membership_desktop__plan__existing__name}>Corporate</p>
            <div className={styles.new_membership_desktop__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
              <p className={styles.new_membership_desktop__plan__existing__benefit__item}>Access to Shop</p>
            </div>
            <div className={styles.new_membership_desktop__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
              <p className={styles.new_membership_desktop__plan__existing__benefit__item}>All Access to Learning Modules</p>
            </div>
            <div className={styles.new_membership_desktop__plan__existing__benefit}>
              <CheckIcon className={styles.new_membership_desktop__plan__existing__benefit__icon} />
              <p className={styles.new_membership_desktop__plan__existing__benefit__item}>Unlimited Care Navigator Support</p>
            </div>
          </div>
        </div>
      </ShowIf>

      <div className={styles.space_mt_10} />

      {/* Membership plan*/}
      <p className={styles.new_membership_desktop__plan__header}>Explore Membership Plans</p>
      <span className={styles.new_membership_desktop__plan__description}>
        Access Zora Health for as long as you like with our free standard plan. Purchase a plan to unlock exclusive benefits to support your health
        and wellness journey.
      </span>

      <div className={styles.new_membership_desktop__plan__container}>
        <MembershipCard
          isBasic
          isCurrent={membership.membershipName === MembershipName.BASIC}
          name={MembershipName.BASIC}
          price="FREE"
          discount="0%"
          pillarAccess="No Access"
          callCredit="0"
          chatPriority="Standard"
          isDisabled={isLoading || membership.membershipName === MembershipName.CORPORATE}
          onSelect={onSelect}
          onContinue={onContinue}
          subscription={subscription}
        />
        <MembershipCard
          isCurrent={membership.membershipName === MembershipName.FULL}
          name={MembershipName.FULL}
          price={`${convertISOCurrencyToSymbol(fullPrice?.currency || "")}${((fullPrice?.unitAmount || 0) / 100.0).toFixed(2)}`}
          discount="10%"
          pillarAccess="All Pillars"
          callCredit="5"
          chatPriority="Priority"
          isDisabled={isLoading || membership.membershipName === MembershipName.CORPORATE}
          onContinue={onContinue}
          onSelect={onSelect}
          freeTrialActivated={membershipPlaceholder.applyFreeTrial}
          freeTrialAvailable={subscription.freeTrialAvailable}
          onToggleFreeTrial={toggleFreeTrial}
          subscription={subscription}
        />
        <MembershipCard
          isCurrent={membership.membershipName === MembershipName.CORPORATE}
          name={MembershipName.CORPORATE}
          price="Check Eligibility"
          discount="10%"
          pillarAccess="All Pillars"
          callCredit="5"
          chatPriority="Priority"
          isDisabled={isLoading || membership.membershipName === MembershipName.CORPORATE}
          onContinue={onContinue}
          onSelect={onSelect}
          subscription={subscription}
        />
        <div className={styles.space_mr_5} />
      </div>
    </div>
  );
};

export default ContentDesktop;
