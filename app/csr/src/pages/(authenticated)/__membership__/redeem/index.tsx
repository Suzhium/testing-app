import clsx from "clsx";
import { useAtom } from "jotai";
import { X } from "lucide-react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import zoraLogo from "@/assets/login/zora-logo.webp";
import { membershipPlaceholderAtom, subscriptionAtom } from "@/atoms";
import { MembershipName } from "@/types";

import styles from "./Redeem.module.scss";

export function Component() {
  const [subscription] = useAtom(subscriptionAtom);
  const [, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [searchParams] = useSearchParams();

  const [selectedOption, setSelectedOption] = useState<string>("");

  const navigate = useNavigate();

  const handleAllAccess = async () => {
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
      applyFreeTrial: false,
      chosenPillars: ["all"],
    }));
    navigate("/membership/overview?ob=true");
  };

  const handleContinue = () => {
    if (selectedOption === "DISCOUNT") {
      handleAllAccess();
      return;
    }
    handleCorporate();
  };

  const handleCorporate = () => {
    const selectedPrice = subscription.prices.find((price) => price.lookupKey.includes(MembershipName.CORPORATE));

    setMembershipPlaceholder((prev) => ({
      ...prev,
      membershipName: MembershipName.CORPORATE,
      priceId: selectedPrice?.id ?? "",
      lookupKey: selectedPrice?.lookupKey ?? "",
      subTotalPriceAmount: selectedPrice?.unitAmount ?? null,
      subTotalPriceCurrency: selectedPrice?.currency ?? null,
      discountPriceAmount: 0,
      discountPriceCurrency: selectedPrice?.currency ?? null,
      totalPriceAmount: selectedPrice?.unitAmount ?? null,
      totalPriceCurrency: selectedPrice?.currency ?? null,
    }));
    navigate("/membership/eligibility");
  };

  const handleSkip = () => {
    const redirectUrl = searchParams.get("redirectTo") || "/";
    const sourceUrl = searchParams.get("source") || "";
    const isFreeTrial = searchParams.get("ft") || "false";

    navigate(`${redirectUrl}?source=${sourceUrl}&ft=${isFreeTrial}`, {
      replace: true,
    });
  };
  return (
    <div className={styles.redeem}>
      <div className={styles.redeem__header}>
        <img className={styles.redeem__logo} src={zoraLogo} alt="zora" />
        <X className={styles.redeem__close} onClick={handleSkip} />
      </div>
      <div className={styles.redeem__content}>
        <span className={styles.redeem__title}>Check if You Have a Free Zora Health Membership</span>
        <div className={styles.redeem__options}>
          <button
            type="button"
            className={clsx(styles.redeem__button, selectedOption === "CORPORATE" && styles.redeem__selected)}
            onClick={() => setSelectedOption("CORPORATE")}
          >
            Check Corporate Membership
          </button>
          <button
            type="button"
            className={clsx(styles.redeem__button, selectedOption === "DISCOUNT" && styles.redeem__selected)}
            onClick={() => setSelectedOption("DISCOUNT")}
          >
            Discount Code
          </button>
        </div>
        <button onClick={handleContinue} disabled={!selectedOption} type="button" className={styles.redeem__continue}>
          Continue
        </button>
        <button onClick={handleSkip} type="button" className={styles.redeem__skip}>
          Skip This Step
        </button>
      </div>
    </div>
  );
}
