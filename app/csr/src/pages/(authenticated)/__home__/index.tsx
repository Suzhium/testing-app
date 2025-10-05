import { useAtom } from "jotai";
import { Suspense, lazy, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { moduleAtom, userAtom } from "@/atoms";
import { shopAtom } from "@/atoms/shop";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";

const HomeDesktop = lazy(() => import("@/components/home/desktop"));
const HomeMobile = lazy(() => import("@/components/home/mobile"));

document.body.style.height = "";

export function Component() {
  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();

  // Atoms
  const [user] = useAtom(userAtom);
  const [module] = useAtom(moduleAtom);
  const [shop] = useAtom(shopAtom);

  useEffect(() => {
    const isSessionExpired = searchParams.get("sessionExpired");
    if (isSessionExpired && isSessionExpired === "true") {
      toast.error(t("login.session_expired") || "", {
        position: "bottom-center",
      });
      searchParams.delete("sessionExpired");
      setSearchParams(searchParams);
    }
  }, []);

  return (
    <div>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <HomeDesktop breakpoint={breakpoint} navigate={navigate} user={user} module={module} shop={shop} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <HomeMobile breakpoint={breakpoint} navigate={navigate} user={user} module={module} shop={shop} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
