import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import GoogleLogo from "@/assets/sso/Google.svg";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { useGoogleSSoLogin } from "@/hooks/use-google-sso-login";

import { PATH_HOME } from "@/constants";
import NavbarCheckout from "../navbar-checkout";
import styles from "./guest.module.scss";

export function Component() {
  const [searchParams] = useSearchParams();
  const breakpoint = useBreakpoint();
  const googleLogin = useGoogleSSoLogin();

  const navigate = useNavigate();

  return (
    <div className={styles.guest}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <NavbarCheckout />
      </ShowIf>
      <div className={styles.guest__container}>
        <div className={styles.guest__content}>
          <div className={styles.guest__header}>
            <ArrowLeft onClick={() => navigate(-1)} />
            <span>Checkout Method</span>
          </div>
          <button type="button" onClick={() => navigate(searchParams.get("redirectTo") || PATH_HOME)} className={styles.guest__checkout}>
            Checkout as Guest
          </button>
          <div className={styles.guest__divider}>
            <hr />
            <span>Or</span>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/register?redirectTo=${searchParams.get("redirectTo")}`)}
            className={styles.guest__createAccount}
          >
            Create Account
          </button>
          <span className={styles.guest__account}>
            Already have an account?{" "}
            <Link className={styles.guest__login} to={`/login?redirectTo=${searchParams.get("redirectTo")}`}>
              Log In
            </Link>
          </span>
          <div className={styles.guest__divider}>
            <hr />
            <span>Or</span>
          </div>
          <div className={styles.guest__sso}>
            <button onClick={googleLogin} type="button" className={styles.guest__ssoButton}>
              <img alt="google" className={styles.ssoImage} src={GoogleLogo} />
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
