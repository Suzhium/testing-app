import { useAtom } from "jotai";
import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useCountdown } from "usehooks-ts";

import {
  membershipAtom,
  // membershipPlaceholderAtom,
  shopAtom,
  upgradeCorporatePlaceholderAtom,
  userAtom,
} from "@/atoms";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import { delay } from "@/lib/utils";
import {
  usePaymentGetProductQuery,
  useUserGetMembershipQuery,
  useUserPostCorporateClaimMutation,
  useUserPostCorporateProveClaimMutation,
  useUserPostCorporateUpgradeMutation,
} from "@/query";
import { MembershipName } from "@/types";

import type { IUserGetMembershipResponse } from "@/models";
import { env } from "@env";
import { ContentDesktop } from "./content-desktop";
import { ContentMobile } from "./content-mobile";
import { CheckingStep } from "./interface";

export const Component = () => {
  // const [_membershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [membership, setMembership] = useAtom(membershipAtom);
  const [shop, setShop] = useAtom(shopAtom);
  const [upgradeCorporatePlaceholder, setUpgradeCorporatePlaceholder] = useAtom(upgradeCorporatePlaceholderAtom);
  const [user] = useAtom(userAtom);

  const userCorporateClaimMutation = useUserPostCorporateClaimMutation();
  const userPostCorporateProveClaimMutation = useUserPostCorporateProveClaimMutation();
  const userPostCorporateUpgradeMutation = useUserPostCorporateUpgradeMutation();
  const userMembershipQuery = useUserGetMembershipQuery({ enabled: false });

  const [count, { startCountdown, resetCountdown }] = useCountdown({
    countStart: 60,
    countStop: 0,
    intervalMs: 1000,
  });

  const breakpoint = useBreakpoint();
  // const _navigate = useNavigate();

  const [step, setStep] = useState<CheckingStep>(CheckingStep.EMAIL_CHECKING);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const paymentGetProducts = usePaymentGetProductQuery();

  useEffect(() => {
    return () => {
      (async () => {
        const result = await paymentGetProducts.mutateAsync({
          page: 1,
          limit: 10,
          kind: shop.filters.productType,
          life_stage: shop.filters.lifeStage,
          country: user.preferences.SELECTED_COUNTRY ?? "SGP",
        });
        setShop({
          ...shop,
          // productList: result.data.products.filter((product) => product.country === user.preferences.SELECTED_COUNTRY) ?? [],
          productList: result.data.products ?? [],
          productPagination: result.metadata,
        });
      })();
    };
  }, []);

  const checkEmailFormat = (email: string) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const handleSubmitEmail = async (email?: string | null, showLoading?: boolean) => {
    if (!email || !checkEmailFormat(email)) {
      setErrorMessage("Enter a valid email with the format: example@zorahealth.com");
      return;
    }

    try {
      setIsLoading(true);

      setUpgradeCorporatePlaceholder((prev) => ({
        ...prev,
        email: email,
      }));

      const res = await userCorporateClaimMutation.mutateAsync({
        email: email,
      });

      setUpgradeCorporatePlaceholder((prev) => ({
        ...prev,
        credentialId: res.data?.credential_id,
      }));

      if (showLoading) {
        setStep(CheckingStep.LOADING);
        await delay(3000);
      }

      resetCountdown();
      startCountdown();

      setStep(CheckingStep.VERIFY_EMAIL);
    } catch (e) {
      if (showLoading) {
        setStep(CheckingStep.LOADING);
        await delay(3000);
      }
      setStep(CheckingStep.WRONG_EMAIL);
      console.error("error", e);
    } finally {
      setIsLoading(false);
    }
  };

  const refetchMembership = async () => {
    const userMembershipRes = await userMembershipQuery.refetch();
    let userMembership: IUserGetMembershipResponse | null = null;
    let membershipName = MembershipName.BASIC;

    if (userMembershipRes.data) {
      userMembership = userMembershipRes.data;
    }
    if (userMembership?.data) {
      if (userMembership.data.membership_name === "FULL") {
        membershipName = MembershipName.FULL;
      } else if (userMembership.data.membership_name === "SINGLE") {
        membershipName = MembershipName.SINGLE;
      } else if (userMembership.data.membership_name === "CORPORATE") {
        membershipName = MembershipName.CORPORATE;
      }

      setMembership((prev) => ({
        ...prev,
        membershipName,
        startedAt: userMembership.data.started_at || null,
        endedAt: userMembership.data.ended_at || null,
        additionalPermissions: (userMembership.data.additional_permissions || []).map((permission) => ({
          permission: permission.permission,
          type: permission.type,
          value: permission.value,
        })),
        isInitialized: true,
      }));
    }
  };

  const handleUpgradeToCorporate = async () => {
    try {
      setIsLoading(true);
      const res = await userPostCorporateUpgradeMutation.mutateAsync({
        code: upgradeCorporatePlaceholder.otp ?? "",
        credential_id: upgradeCorporatePlaceholder.credentialId ?? "",
      });

      if (res.data?.status) {
        await refetchMembership();
        setStep(CheckingStep.UPGRADED);
      } else {
        throw Error("Can't upgrade to corporate access");
      }
    } catch (e) {
      console.error("error", e);
      toast.error("Can't upgrade to corporate access", {
        position: "bottom-center",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelUpgrade = async () => {
    setIsLoading(true);
    await delay(2000);
    setUpgradeCorporatePlaceholder((prev) => ({
      ...prev,
      otp: null,
      email: null,
      credentialId: null,
    }));

    // navigate("/membership");
    window.location.href = `${env.VITE_SSR_URL}/memberships`;
    setIsLoading(false);
  };

  const onOtpInput: (otp: string) => void = (otp) => {
    setUpgradeCorporatePlaceholder((prev) => ({
      ...prev,
      otp: otp,
    }));
  };

  const verifyOtp = async (otp: string) => {
    try {
      setIsLoading(true);
      const res = await userPostCorporateProveClaimMutation.mutateAsync({
        credential_id: upgradeCorporatePlaceholder.credentialId ?? "",
        code: otp,
      });

      if (res.data?.status) {
        setStep(CheckingStep.USER_CONFIRMATION);
      } else {
        throw Error("Invalid OTP");
      }
    } catch (e) {
      console.error("error", e);
      toast.error("Invalid OTP", { position: "bottom-center" });
    } finally {
      setIsLoading(false);
    }
  };

  const goBackToUpgradePage = () => {
    // navigate("/membership/upgrade", { replace: false });
    window.location.replace(`${env.VITE_SSR_URL}/memberships`);
  };
  const goBackToInitialPage = () => {
    setStep(CheckingStep.EMAIL_CHECKING);
  };

  const init = () => {
    setUpgradeCorporatePlaceholder((prev) => ({
      ...prev,
      otp: null,
      email: null,
      credentialId: null,
    }));

    // if (!membershipPlaceholder.membershipName || membershipPlaceholder.membershipName !== MembershipName.CORPORATE) {
    //   // return navigate("/membership");
    //   window.location.href = `${env.VITE_SSR_URL}/memberships`;
    //   return;
    // }

    if (membership.membershipName === MembershipName.CORPORATE) {
      // return navigate("/membership");
      window.location.href = `${env.VITE_SSR_URL}/memberships`;
      return;
    }
  };

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <ContentDesktop
          step={step}
          handleSubmitEmail={handleSubmitEmail}
          upgradeCorporatePlaceholder={upgradeCorporatePlaceholder}
          resendTimerCount={count}
          verifyOtp={verifyOtp}
          onOtpInput={onOtpInput}
          isLoading={isLoading}
          handleUpgradeToCorporate={handleUpgradeToCorporate}
          handleCancelUpgrade={handleCancelUpgrade}
          goBackToUpgradePage={goBackToUpgradePage}
          goBackToInitialPage={goBackToInitialPage}
          errorMessage={errorMessage}
        />
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <ContentMobile
          step={step}
          handleSubmitEmail={handleSubmitEmail}
          upgradeCorporatePlaceholder={upgradeCorporatePlaceholder}
          resendTimerCount={count}
          verifyOtp={verifyOtp}
          onOtpInput={onOtpInput}
          isLoading={isLoading}
          handleUpgradeToCorporate={handleUpgradeToCorporate}
          handleCancelUpgrade={handleCancelUpgrade}
          goBackToUpgradePage={goBackToUpgradePage}
          goBackToInitialPage={goBackToInitialPage}
          errorMessage={errorMessage}
        />
      </ShowIf>
    </Async>
  );
};
