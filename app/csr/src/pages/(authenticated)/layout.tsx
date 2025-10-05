import { useAtom } from "jotai";
import { sortBy } from "lodash-es";
import { usePostHog } from "posthog-js/react";
import { Suspense, lazy } from "react";
import { Helmet } from "react-helmet-async";
import { Outlet, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import {
  type ITokenAtom,
  type Modules,
  membershipAtom,
  membershipPlaceholderAtom,
  moduleAtom,
  paymentMethodAtom,
  subscriptionAtom,
  tokenAtom,
  userAtom,
} from "@/atoms";
import { DEFAULT_APPOINTMENT_FORM, appointmentFormAtom } from "@/atoms/appointment";
import { shopAtom } from "@/atoms/shop";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { preloadImage } from "@/lib/image";
import { clearAllStorage, getStorage } from "@/lib/jotai";
import type {
  IPaymentGetConfigResponse,
  IPaymentGetCurrentCartResponse,
  IPaymentGetPaymentMethodsResponse,
  IPaymentGetProductFiltersResponse,
  IPaymentGetProductResponse,
  IPaymentGetSubscriptionsResponse,
  IPaymentShopPoliciesResponse,
  IPaymentShopPolicyResponse,
  IUserGetMembershipResponse,
  IUserGetPausedMembershipResponseSchema,
} from "@/models";
import { chatSearch } from "@/providers/chat-search-provider";
import {
  useGetModules,
  usePaymentGetConfigQuery,
  usePaymentGetCurrentCartQuery,
  usePaymentGetPaymentMethodsQuery,
  usePaymentGetProductFiltersQuery,
  usePaymentGetProductQuery,
  usePaymentGetShopPoliciesQuery,
  usePaymentGetShopPolicyQuery,
  usePaymentGetSubscriptionsQuery,
  useUserGetMembershipQuery,
  useUserGetPausedMembershipQuery,
  useUserLogoutMutation,
  useUserRefreshTokenMutation,
} from "@/query";
import { useUserGetProfileQuery } from "@/query";
import { useGetModulesStatus } from "@/query/module/get-modules-status";
import { type CardBrand, MembershipName } from "@/types";

import { PATH_HOME } from "@/constants";
import { pillars } from "./__learn__";
import styles from "./styles.module.scss";

const DesktopNavigationBar = lazy(() => import("./navbar-desktop"));
const MobileNavigationBar = lazy(() => import("./navbar-mobile"));

export function Component() {
  let token = getStorage<ITokenAtom>("token", {}, "cookie");

  // States
  const [, setUser] = useAtom(userAtom);
  const [, setPayment] = useAtom(subscriptionAtom);
  const [, setPaymentMethod] = useAtom(paymentMethodAtom);
  const [, setMembership] = useAtom(membershipAtom);
  const [, setToken] = useAtom(tokenAtom);
  const [membershipPlaceholder, setMembershipPlaceholder] = useAtom(membershipPlaceholderAtom);
  const [shop, setShop] = useAtom(shopAtom);
  const [, setModule] = useAtom(moduleAtom);
  const [, setAppointmentForm] = useAtom(appointmentFormAtom);

  // Queries
  const userProfileQuery = useUserGetProfileQuery({ enabled: false });
  const paymentConfigQuery = usePaymentGetConfigQuery();
  const userMembershipQuery = useUserGetMembershipQuery({ enabled: false });
  const paymentMethodsQuery = usePaymentGetPaymentMethodsQuery({
    enabled: false,
  });
  const subscriptionQuery = usePaymentGetSubscriptionsQuery({
    enabled: false,
    query: { status: "active" },
  });
  const refreshTokenMutation = useUserRefreshTokenMutation();
  const userGetPausedMembership = useUserGetPausedMembershipQuery({
    enabled: false,
  });
  const paymentGetProductQuery = usePaymentGetProductQuery();
  const paymentgetCurrentCartQuery = usePaymentGetCurrentCartQuery({
    enabled: false,
  });
  const getModulesStatus = useGetModulesStatus();
  const getModules = useGetModules();
  const getShopPolicyQuery = usePaymentGetShopPolicyQuery();
  const getShopPoliciesQuery = usePaymentGetShopPoliciesQuery();
  const getProductFilters = usePaymentGetProductFiltersQuery({ enabled: false });
  const logoutMutation = useUserLogoutMutation();

  // Hooks
  const breakpoint = useBreakpoint();
  const posthog = usePostHog();
  const guestLogin = useGuestLogin();
  const [searchParams] = useSearchParams();

  // Functions
  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch {}

    clearAllStorage();
    chatSearch.clear();

    setToken((prev) => ({ ...prev, role: "guest" }));

    await guestLogin();

    toast.success("Your session is expired", {
      style: {
        background: "white",
        border: "none",
      },
    });

    window.location.replace(PATH_HOME);
  };

  const init = async () => {
    setAppointmentForm(DEFAULT_APPOINTMENT_FORM);

    if (token.role !== "user" && !token.isAuthenticated) {
      await guestLogin();
      token.role = "guest";
    }

    token = getStorage<ITokenAtom>("token", {}, "cookie");

    // check if the access token is almost expired. Give 30 minutes buffer
    const now = new Date().getTime();
    let needRefresh = false;

    if (token.expiresAt) {
      // check if the token is almost expired with 30 minutes buffer
      const expiresAt = new Date(token.expiresAt).getTime();
      needRefresh = expiresAt - now < 30 * 60 * 1000;
    } else {
      needRefresh = true;
    }

    if (needRefresh) {
      try {
        const refreshToken = await refreshTokenMutation.mutateAsync();

        setToken({
          accessToken: refreshToken.data.access_token || "",
          refreshToken: token.refreshToken,
          expiresAt: token.expiresAt,
          issuedAt: token.issuedAt,
          isAuthenticated: true,
          isInitialized: true,
          role: token.role,
        });
      } catch {
        await handleLogout();

        return;
      }
    }

    const userProfile = await userProfileQuery.refetch();

    const [paymentConfigRes, productRes, moduleRes, shopPolicyRes, shopPoliciesRes, productFiltersRes] = await Promise.allSettled([
      paymentConfigQuery.mutateAsync(userProfile.data?.data.preferences.SELECTED_COUNTRY ?? "SGP"),
      paymentGetProductQuery.mutateAsync({
        limit: 10,
        page: 1,
        country: userProfile.data?.data.preferences.SELECTED_COUNTRY ?? "SGP",
      }),
      getModulesStatus.mutateAsync({ status: "IN_PROGRESS" }),
      getShopPolicyQuery.mutateAsync(userProfile.data?.data.preferences.SELECTED_COUNTRY ?? "SGP"),
      getShopPoliciesQuery.mutateAsync(),
      getProductFilters.refetch(),
    ]);

    let userMembership: IUserGetMembershipResponse | null = null;
    let paymentMethods: IPaymentGetPaymentMethodsResponse | null = null;
    let subscriptions: IPaymentGetSubscriptionsResponse | null = null;
    let pausedMembership: IUserGetPausedMembershipResponseSchema | null = null;
    let cart: IPaymentGetCurrentCartResponse | null = null;

    if (token.role === "user") {
      const [userMembershipRes, paymentMethodsRes, subscriptionsRes, pausedMembershipRes, cartRes] = await Promise.allSettled([
        userMembershipQuery.refetch(),
        paymentMethodsQuery.refetch(),
        subscriptionQuery.refetch(),
        userGetPausedMembership.refetch(),
        paymentgetCurrentCartQuery.refetch(),
      ]);

      if (userMembershipRes.status === "fulfilled" && userMembershipRes.value.data) {
        userMembership = userMembershipRes.value.data;
      }

      if (paymentMethodsRes.status === "fulfilled" && paymentMethodsRes.value.data) {
        paymentMethods = paymentMethodsRes.value.data;
      }

      if (subscriptionsRes.status === "fulfilled" && subscriptionsRes.value.data) {
        subscriptions = subscriptionsRes.value.data;
      }

      if (pausedMembershipRes.status === "fulfilled" && pausedMembershipRes.value.data) {
        pausedMembership = pausedMembershipRes.value.data;
      }

      if (cartRes.status === "fulfilled" && cartRes.value.data) {
        cart = cartRes.value.data;
      }
    }

    let paymentConfig: IPaymentGetConfigResponse | null = null;
    if (paymentConfigRes.status === "fulfilled" && paymentConfigRes.value.data) {
      paymentConfig = paymentConfigRes.value;
    }

    let product: IPaymentGetProductResponse | null = null;
    if (productRes.status === "fulfilled" && productRes.value) {
      product = productRes.value;
    }

    // biome-ignore lint:
    let module: any = null;
    if (moduleRes.status === "fulfilled" && moduleRes.value) {
      module = moduleRes.value;
    }

    let shopPolicy: IPaymentShopPolicyResponse | null = null;
    if (shopPolicyRes.status === "fulfilled" && shopPolicyRes.value.data) {
      shopPolicy = shopPolicyRes.value;
    }

    let shopPolicies: IPaymentShopPoliciesResponse | null = null;
    if (shopPoliciesRes.status === "fulfilled" && shopPoliciesRes.value.data) {
      shopPolicies = shopPoliciesRes.value;
    }

    let productFilters: IPaymentGetProductFiltersResponse | null = null;
    if (productFiltersRes.status === "fulfilled" && productFiltersRes.value.data) {
      productFilters = productFiltersRes.value.data;
    }

    if (userProfile?.data && !(window.location.pathname.includes("/checkout/confirmation/") && token.role === "guest")) {
      setUser({
        createadAt: userProfile.data.data.created_at || "",
        dob: userProfile.data.data.dob || "",
        email: userProfile.data.data.email || "",
        firstName: userProfile.data.data.first_name || "",
        gender: userProfile.data.data.gender || "",
        id: userProfile.data.data.id || "",
        interests: userProfile.data.data.interests || [],
        profilePicture: userProfile.data.data.profile_picture || "",
        lastName: userProfile.data.data.last_name || "",
        phone: userProfile.data.data.phone || "",
        verified: userProfile.data.data.verified || false,
        isInitialized: true,
        phone_country_code: userProfile.data.data.phone_country_code.trim() || "",
        preferences: {
          SELECTED_COUNTRY: userProfile.data.data.preferences.SELECTED_COUNTRY || "",
          SELECTED_CURRENCY: userProfile.data.data.preferences.SELECTED_CURRENCY || "",
          SELECTED_LANGUAGE: userProfile.data.data.preferences.SELECTED_LANGUAGE || "",
          SELECTED_PHONE_COUNTRY_CODE: userProfile.data.data.preferences.SELECTED_PHONE_COUNTRY_CODE || "",
        },
      });
    }

    const prices = paymentConfig?.data.prices || [];

    if (paymentConfig?.data) {
      await setPayment({
        stripe: {
          publishableKey: paymentConfig?.data.publishable_key || "",
        },
        prices: prices.map((price) => ({
          currency: price.currency,
          id: price.id,
          nickname: price.nickname,
          productId: price.product_id,
          type: price.type,
          unitAmount: price.unit_amount,
          lookupKey: price.lookup_key,
        })),
        freeTrialAvailable: paymentConfig?.data.free_trial_available || false,
        freeTrialDuration: paymentConfig?.data.free_trial_duration || 0,
        freeTrialExpiryReminderDaysBefore: paymentConfig?.data.free_trial_expiry_reminder_days_before || 0,
        free_trial_ended_at: paymentConfig?.data.free_trial_ended_at || null,
        free_trial_started_at: paymentConfig?.data.free_trial_started_at || null,
        isInitialized: true,
      });
    }

    let membershipName = MembershipName.BASIC;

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
        permissions: (userMembership.data.permissions || []).map((permission) => ({
          permission: permission.permission,
          type: permission.type,
          value: permission.value,
        })),
        permission_usages: (userMembership.data.permission_usages || []).map((permission) => ({
          permission: permission.permission,
          type: permission.type,
          value: permission.value,
        })),
        isInitialized: true,
        workspace_entitlement: {
          care: {
            max_free_calls: userMembership.data.workspace_entitlement?.care?.max_free_calls || 0,
            current_usage_max_free_calls: userMembership.data.workspace_entitlement?.care?.current_usage_max_free_calls || 0,
          },
        },
      }));
    }

    if (paymentMethods?.data) {
      if (token.role === "user") {
        setPaymentMethod({
          paymentMethods: (paymentMethods.data.payment_methods || []).map((method) => ({
            id: method.id,
            brand: method.brand,
            lastDigits: method.last_digits,
            expMonth: method.exp_month,
            expYear: method.exp_year,
            country: method.country,
            issuer: method.issuer,
            funding: method.funding,
          })),
          isInitialized: true,
        });
      } else {
        setPaymentMethod({
          paymentMethods: [],
          isInitialized: true,
        });
      }
    }

    if ((!membershipPlaceholder.applyFreeTrial || !searchParams.get("ft")) && !searchParams.get("ob")) {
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
    }

    if (pausedMembership?.data?.membership_name) {
      setMembership((prev) => ({
        ...prev,
        pausedMembership: {
          id: pausedMembership.data.id,
          userId: pausedMembership.data.user_id,
          membershipName: pausedMembership.data.membership_name,
          startedAt: pausedMembership.data.started_at,
          endedAt: pausedMembership.data.ended_at,
          pausedAt: pausedMembership.data.paused_at,
          isActive: pausedMembership.data.is_active,
        },
        isInitialized: true,
      }));
    }

    if (subscriptions?.data?.subscriptions && subscriptions.data.subscriptions.length > 0) {
      const subscription = subscriptions.data?.subscriptions[0];

      if (!subscription?.pause_collection) {
        if (subscription?.lookup_key.includes(MembershipName.FULL)) {
          membershipName = MembershipName.FULL;
        } else if (subscription?.lookup_key.includes(MembershipName.SINGLE)) {
          membershipName = MembershipName.SINGLE;
        }

        setMembership((prev) => ({
          ...prev,
          membershipName,
          subscriptionId: subscription?.id || null,
          paymentMethodBrand: (subscription?.payment_method_brand as CardBrand) || null,
          paymentMethodLastDigits: subscription?.payment_method_last_digits || null,
          paymentMethodId: subscription?.payment_method_id || null,
          startDate: subscription?.start_date ? new Date(subscription?.start_date || "") : null,
          endDate: subscription?.end_date ? new Date(subscription?.end_date || "") : null,
          cancelDate: subscription?.cancel_date ? new Date(subscription?.cancel_date || "") : null,
          isFreeTrial: subscription?.status === "trialing",
        }));
      }

      setMembershipPlaceholder((prev) => ({
        ...prev,
        membershipName: membershipName,
        totalPriceAmount: prices.find((price) => price.lookup_key.includes(membershipName))?.unit_amount || null,
        totalPriceCurrency: prices.find((price) => price.lookup_key.includes(membershipName))?.currency || null,
      }));
    }

    let updatedShop = { ...shop };
    if (productFilters?.data) {
      const sortedLifeStageFilters = sortBy(productFilters.data?.life_stage || [], "title");
      const sortedProductTypeFilters = sortBy(productFilters.data?.product_type || [], "title");

      updatedShop = {
        ...updatedShop,
        availableFilters: {
          lifeStage: sortedLifeStageFilters,
          productType: sortedProductTypeFilters,
        },
      };
    }

    if (product?.data) {
      updatedShop = {
        ...updatedShop,
        productList: product.data?.products.filter((p) => p.country === userProfile?.data?.data.preferences.SELECTED_COUNTRY) || [],
        productPagination: product.metadata,
      };
    }

    if (cart?.data) {
      updatedShop = { ...updatedShop, cart: cart.data };
    }

    if (shopPolicy?.data) {
      updatedShop = {
        ...updatedShop,
        shopPolicy: shopPolicy.data,
        stripe: { ...updatedShop.stripe, currency: shopPolicy.data.currency },
      };
    }

    if (shopPolicies?.data) {
      updatedShop = {
        ...updatedShop,
        shopPolicies: shopPolicies.data,
      };
    }

    setShop(updatedShop);

    for (const p of product?.data?.products || []) preloadImage(p.image_url);

    setModule({
      modules: { ...module.modules, IN_PROGRESS: module.data || [] },
      isInitialized: true,
    });

    for (const p of product?.data?.products || []) preloadImage(p.image_url);

    getModulesStatus
      .mutateAsync({
        status: "IN_PROGRESS",
        limit: 100,
      })
      .then((data) => {
        for (const m of data.data || []) preloadImage(m.header_img_url);
      });

    Promise.all(pillars.map((pillar) => getModules.mutateAsync({ pillar: pillar.pillar }))).then((data) => {
      const modules: Modules = { ...module.modules };

      for (const d of data) {
        if (d.data.length > 0) {
          const pillar = d.data[0].pillar as keyof Modules;
          modules[pillar] = d.data || [];
        }
        for (const m of d.data || []) preloadImage(m.header_img_url);
      }

      setModule({ modules, isInitialized: true });
    });

    posthog.identify(userProfile?.data?.data.id, {
      email: userProfile?.data?.data.email,
    });
  };

  return (
    <>
      <Helmet>
        <title>Zora Health</title>
      </Helmet>
      <Async request={init} skeleton={<Spin />}>
        <div className={styles.container}>
          {/* Desktop Navbar */}

          <ShowIf condition={breakpoint > Breakpoints.sm}>
            <Suspense fallback={<Spin />}>
              <DesktopNavigationBar />
            </Suspense>
          </ShowIf>

          {/* Mobile Navbar */}
          <ShowIf condition={breakpoint <= Breakpoints.sm}>
            <Suspense fallback={<Spin />}>
              <MobileNavigationBar />
            </Suspense>
          </ShowIf>
          <Outlet />
        </div>
      </Async>
    </>
  );
}
