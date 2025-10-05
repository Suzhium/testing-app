import { env } from "@env";
import { ArrowLeftOnRectangleOutline, Cog8ToothOutline } from "@graywolfai/react-heroicons";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import ZoraIcon from "@/assets/logo/zora.svg";
import { tokenAtom, userAtom } from "@/atoms";
import { cartPopupAtom } from "@/atoms/cart-popup";
import { shopAtom } from "@/atoms/shop";
import CartAddPopup from "@/components/cart/desktop/popup/CartAddPopup";
import { Button } from "@/components/common/button";
import AccountIcon from "@/components/icons/account";
import Activity from "@/components/icons/activity";
import BagIcon from "@/components/icons/bag";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { clearAllStorage } from "@/lib/jotai";
import { chatSearch } from "@/providers/chat-search-provider";
import { useUserLogoutMutation } from "@/query";

import LanguageIcon from "@/components/icons/language";
import { PATH_HOME } from "@/constants";
import { GraduationCapIcon, IdCardIcon } from "lucide-react";
import styles from "./styles.module.scss";

export const DesktopNavigationBar = () => {
  // State
  const [cartPopup] = useAtom(cartPopupAtom);
  const [shop] = useAtom(shopAtom);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [user] = useAtom(userAtom);
  const [token, setToken] = useAtom(tokenAtom);

  // Query
  const logoutMutation = useUserLogoutMutation();

  // Hooks
  const drodownMenu = useRef<HTMLDivElement>(null);
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const location = useLocation();
  const guestLogin = useGuestLogin();

  // Functions
  const handleNavigation = (link: string) => {
    setShowDropdown(false);
    navigate(link);
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch {}

    clearAllStorage();
    chatSearch.clear();

    setToken((prev) => ({ ...prev, role: "guest" }));

    await guestLogin();

    toast.success("Logout successful", {
      style: {
        background: "white",
        border: "none",
      },
    });

    window.location.replace(PATH_HOME);
  };

  const closeDropdown = (e: Event) => {
    if (e.target && showDropdown && !drodownMenu.current?.contains(e.target as Node)) {
      setShowDropdown(!showDropdown);
    }
  };
  document.addEventListener("mousedown", closeDropdown);

  const showNavbar = ![
    "/checkout",
    "/membership/overview",
    "/membership/payment-method",
    "/guest",
    "/guest/address",
    "/membership/successful",
    "/care/video-call/checkout",
    "/membership/redeem",
  ].includes(location.pathname);

  return (
    <ShowIf condition={showNavbar}>
      <div className={styles.navbar}>
        <div className={styles.navbar__container}>
          <ShowIf condition={cartPopup.showPopup}>
            <div className={styles.navbar__overlay} />
          </ShowIf>
          <img className={styles.navbar__logo} src={ZoraIcon} alt="Zora Logo" onClick={() => navigate(PATH_HOME)} />
          <div className={styles.navbar__item_container}>
            <a className={clsx(location.pathname === "/learn" && styles.navbar__item_active, styles.navbar__item)} href={`${env.VITE_SSR_URL}/learn`}>
              Learn
            </a>
            <a
              className={clsx(location.pathname === "/navigate" && styles.navbar__item_active, styles.navbar__item)}
              href={`${env.VITE_SSR_URL}/navigate`}
            >
              Navigate
            </a>
            <a
              className={clsx(location.pathname === "/diagnostic-tests" && styles.navbar__item_active, styles.navbar__item)}
              href={`${env.VITE_SSR_URL}/diagnostic-tests`}
            >
              Test
            </a>
            {/* <ShowIf condition={token.role === "user"}>
            <div className={clsx(location.pathname === "/chat" && styles.navbar__item_active, styles.navbar__item)} onClick={() => navigate("/chat")}>
              Chat
            </div>
          </ShowIf> */}
            <div className={clsx(location.pathname === "/shop" && styles.navbar__item_active, styles.navbar__item)} onClick={() => navigate("/shop")}>
              Shop
            </div>
            <a className={clsx(styles.navbar__item)} href={`${env.VITE_SSR_URL}/doctors`}>
              Find a Doctor
            </a>
            <a className={clsx(styles.navbar__item)} href={`${env.VITE_SSR_URL}/clinics`}>
              Find a Clinic
            </a>
          </div>
          <div className={styles.navbar__action_container}>
            <a
              className={styles.navbar__action_country_selector}
              href={token.role === "user" ? `${env.VITE_SSR_URL}/accounts/country` : `${env.VITE_SSR_URL}/register?redirectTo=/accounts/country`}
            >
              <LanguageIcon width={32} height={32} />
              <div>{user.preferences.SELECTED_COUNTRY}</div>
            </a>
            <ShowIf condition={breakpoint > Breakpoints.md && token.role === "user"}>
              <Button
                type="button"
                className={styles.navbar__action_button}
                onClick={() => {
                  window.open("https://wa.me/6587770688", "_blank");
                }}
              >
                Chat with us
              </Button>
            </ShowIf>
            <div className={clsx(styles.navbar__action, styles.navbar__cart)}>
              <BagIcon onClick={() => navigate("/cart")} width={34} height={34} />
              <ShowIf condition={(shop.cart?.products?.length ?? 0) > 0}>
                <span className={styles.navbar__cart_quantity}>
                  {(shop.cart?.products?.length ?? 0) > 9 ? "9+" : (shop.cart?.products?.length ?? 0)}
                </span>
              </ShowIf>

              <ShowIf condition={cartPopup.showPopup}>
                <CartAddPopup />
              </ShowIf>
            </div>
            <ShowIf condition={token.role !== "user"}>
              {/* <Link to={"/register"} className={styles.navbar__signupButton}>
                Sign Up
              </Link> */}
              <Link to={"/login"} className={styles.navbar__loginButton}>
                Log In / Sign Up
              </Link>
            </ShowIf>
            <ShowIf condition={token.role === "user"}>
              <div className={clsx(styles.navbar__action, styles.navbar__account)}>
                <AccountIcon width={34} height={34} onClick={() => setShowDropdown(true)} />
                {showDropdown && (
                  <div ref={drodownMenu} className={styles.dropdown}>
                    <div className={styles.dropdown__email}>
                      <span>Signed in as</span>
                      <span>{user.email}</span>
                    </div>
                    <div onClick={() => handleNavigation("/activity")} className={styles.dropdown__item}>
                      <span>Activity</span>
                      <Activity />
                    </div>
                    <div
                      onClick={() => {
                        window.location.href = `${env.VITE_SSR_URL}/memberships`;
                      }}
                      className={styles.dropdown__item}
                    >
                      <span>Link Corporate Membership</span>
                      <IdCardIcon />
                    </div>
                    <div
                      onClick={() => {
                        window.location.href = `${env.VITE_SSR_URL}/subscription`;
                      }}
                      className={styles.dropdown__item}
                    >
                      <span>Manage Learn Subscription</span>
                      <GraduationCapIcon />
                    </div>
                    <div onClick={() => handleNavigation("/account")} className={styles.dropdown__item}>
                      <span>Account Settings</span>
                      <Cog8ToothOutline />
                    </div>
                    <div onClick={handleLogout} className={styles.dropdown__item}>
                      <span>Sign Out</span>
                      <ArrowLeftOnRectangleOutline />
                    </div>
                  </div>
                )}
              </div>
            </ShowIf>
          </div>
        </div>
      </div>
    </ShowIf>
  );
};

export default DesktopNavigationBar;
