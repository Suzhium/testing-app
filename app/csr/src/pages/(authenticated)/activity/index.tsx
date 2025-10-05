import { useAtom } from "jotai";
import { uniqBy } from "lodash-es";
import { Suspense, lazy, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "react-loading-skeleton/dist/skeleton.css";

import { shopAtom } from "@/atoms";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import type { ICart, IPaymentGetCartsParams } from "@/models";
import { usePaymentGetCartsQuery } from "@/query";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

export const Component = () => {
  // State
  const [hasNextPage, setHasNextPage] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [carts, setCarts] = useState<ICart[]>([]);
  const [tab, setTab] = useState("ongoing");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [shop] = useAtom(shopAtom);

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.backgroundColor = "#F7F8FA";

    return () => {
      document.body.style.backgroundColor = "unset";
    };
  }, []);

  // Query
  const getCartsQuery = usePaymentGetCartsQuery();

  // Functions
  const init = async () => {
    setIsLoading(true);
    const result = await getCartsQuery.mutateAsync({ page: 1, limit: 10, status: "confirmed,shipped" });
    setCarts(result.data.carts);
    setHasNextPage(result.metadata.total_page > result.metadata.page);
    setCurrentPage(1);
    setIsLoading(false);
  };

  const handleChangeTab = async (newTab: "ongoing" | "history") => {
    try {
      if (tab === newTab) return;

      setIsLoading(true);
      setTab(newTab);

      const params: IPaymentGetCartsParams = { page: 1, limit: 10 };
      if (newTab === "ongoing") {
        params.status = "confirmed,shipped";
      } else if (newTab === "history") {
        params.status = "completed";
      }

      if (filter === "orders") {
        params.kind = "product";
      } else if (filter === "membership") {
        params.kind = "membership";
      } else if (filter === "appointment") {
        params.kind = "appointment";
      } else if (filter === "test") {
        params.kind = "test";
      } else if (filter === "course") {
        params.kind = "course";
      }

      const result = await getCartsQuery.mutateAsync(params);
      setCarts(result.data.carts);
      setHasNextPage(result.metadata.total_page > result.metadata.page);
      setCurrentPage(1);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeFilter = async (newFilter: "all" | "orders" | "membership" | "appointment" | "test" | "course") => {
    try {
      if (filter === newFilter) return;

      setIsLoading(true);
      setFilter(newFilter);

      const params: IPaymentGetCartsParams = { page: 1, limit: 10 };
      if (tab === "ongoing") {
        params.status = "confirmed,shipped";
      } else if (tab === "history") {
        params.status = "completed";
      }

      if (newFilter === "orders") {
        params.kind = "product";
      } else if (newFilter === "membership") {
        params.kind = "membership";
      } else if (newFilter === "appointment") {
        params.kind = "appointment";
      } else if (newFilter === "test") {
        params.kind = "test";
      } else if (newFilter === "course") {
        params.kind = "course";
      }

      const result = await getCartsQuery.mutateAsync(params);
      setCarts(result.data.carts);
      setHasNextPage(result.metadata.total_page > result.metadata.page);
      setCurrentPage(1);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = async () => {
    try {
      if (!hasNextPage) return;

      const params: IPaymentGetCartsParams = { page: currentPage + 1, limit: 10 };
      if (tab === "ongoing") {
        params.status = "confirmed,shipped";
      } else if (tab === "history") {
        params.status = "completed";
      }

      if (filter === "orders") {
        params.kind = "product";
      } else if (filter === "membership") {
        params.kind = "membership";
      } else if (filter === "appointment") {
        params.kind = "appointment";
      } else if (filter === "test") {
        params.kind = "test";
      } else if (filter === "course") {
        params.kind = "course";
      }

      const result = await getCartsQuery.mutateAsync(params);

      setCarts((prev) => uniqBy([...prev, ...result.data.carts], "id"));
      setHasNextPage(result.metadata.total_page > result.metadata.page);
      setCurrentPage(result.metadata.page);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeeDetails = (cart: ICart) => {
    navigate(`/activity/${cart.id}`, { state: { cart } });
  };

  return (
    <Async request={init} noSkeleton>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentDesktop
            navigate={navigate}
            handleSeeDetails={handleSeeDetails}
            handleChangeTab={handleChangeTab}
            tab={tab}
            isLoading={isLoading}
            handleLoadMore={handleLoadMore}
            carts={carts}
            hasNextPage={hasNextPage}
            filter={filter}
            handleChangeFilter={handleChangeFilter}
            shop={shop}
          />
        </Suspense>
      </ShowIf>

      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentMobile
            navigate={navigate}
            handleSeeDetails={handleSeeDetails}
            handleChangeTab={handleChangeTab}
            tab={tab}
            isLoading={isLoading}
            handleLoadMore={handleLoadMore}
            carts={carts}
            hasNextPage={hasNextPage}
            filter={filter}
            handleChangeFilter={handleChangeFilter}
            shop={shop}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
};
