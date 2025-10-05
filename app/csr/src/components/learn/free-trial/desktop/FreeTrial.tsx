import clsx from "clsx";
import { useAtom } from "jotai";
import { CheckIcon, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { membershipPlaceholderAtom, subscriptionAtom, tokenAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import { allAccessBenefits } from "@/constants";
import { convertISOCurrencyToSymbol } from "@/lib/currency";
import { MembershipName } from "@/types";

import { freeTrialBenefits } from "../data";
import type { FreeTrialProps } from "../data/interface";
import styles from "./FreeTrial.module.scss";

export default function ({ onCloseModal, title, kind, redirectTo = location.pathname }: FreeTrialProps) {
  // State
  const [, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [subscription] = useAtom(subscriptionAtom);
  const [token] = useAtom(tokenAtom);

  const fullPrice = subscription.prices.find((price) => price.lookupKey.includes(MembershipName.FULL)) ?? { currency: "sgd", unitAmount: 2900 };
  const formattedPrice = `${convertISOCurrencyToSymbol(fullPrice?.currency || "")}${((fullPrice?.unitAmount || 0) / 100.0).toFixed(2)}`;

  // Hooks
  const navigate = useNavigate();

  // Functions
  const handleFreeTrial = async () => {
    const selectedPrice = subscription.prices.find((price) => price.lookupKey.includes(MembershipName.FULL));

    await setMembershipPlaceholder((prev) => ({
      ...prev,
      membershipName: MembershipName.FULL,
      priceId: selectedPrice?.id ?? "",
      lookupKey: selectedPrice?.lookupKey ?? "",
      subTotalPriceAmount: selectedPrice?.unitAmount ?? null,
      subTotalPriceCurrency: selectedPrice?.currency ?? null,
      discountPriceAmount: 0,
      discountPriceCurrency: selectedPrice?.currency ?? null,
      totalPriceAmount: selectedPrice?.unitAmount ?? null,
      totalPriceCurrency: selectedPrice?.currency ?? null,
      applyFreeTrial: true,
      chosenPillars: ["all"],
    }));
    if (token.role === "user") {
      navigate(`/membership/payment-method?source=${redirectTo}`);
      return;
    }
    navigate(`/register?redirectTo=/membership/payment-method&source=${redirectTo}&ft=true`);
  };

  const handleSkip = () => {
    navigate(redirectTo);
  };

  return (
    <div className={styles.freeTrial}>
      <div className={styles.freeTrial__header}>
        <span>{title}</span>
        <X onClick={onCloseModal} />
      </div>
      <div className={styles.freeTrial__benefits}>
        {freeTrialBenefits.map((benefit) => (
          <div key={benefit.title} className={clsx(styles.freeTrial__benefit, styles.benefit)}>
            <img className={styles.benefit__icon} src={benefit.icon} alt={benefit.title} />
            <div className={styles.benefit__details}>
              <span className={styles.benefit__title}>
                {benefit.title
                  .replace(
                    "{{FREE_TRIAL_EXPIRY_REMINDER_DAYS_BEFORE}}",
                    `${subscription.freeTrialDuration - subscription.freeTrialExpiryReminderDaysBefore}`,
                  )
                  .replace("{{FREE_TRIAL_DURATION}}", `${subscription.freeTrialDuration}`)}
              </span>
              <span className={styles.benefit__description}>{benefit.description.replace("{{PRICE}}", formattedPrice)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className={clsx(styles.freeTrial__allAccess, styles.allAccess)}>
        <span className={styles.allAccess__title}>All Access</span>
        <span className={styles.allAccess__price}>{formattedPrice} per year</span>
        <div className={styles.allAccess__benefits}>
          {allAccessBenefits.map((benefit) => (
            <div key={benefit} className={styles.allAccess__benefit}>
              <CheckIcon />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
      <button onClick={handleFreeTrial} type="button" className={styles.freeTrial__button}>
        Start {subscription.freeTrialDuration}-day Free Trial
      </button>
      <ShowIf condition={kind === "care"}>
        <button onClick={handleSkip} type="button" className={styles.freeTrial__skip}>
          No Thanks, Skip Trial
        </button>
      </ShowIf>
    </div>
  );
}
