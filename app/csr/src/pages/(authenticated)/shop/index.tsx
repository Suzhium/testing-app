import { useAtom } from "jotai";
import { Suspense, lazy, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { userAtom } from "@/atoms";
import { type IShopFilters, type IShopFiltersKey, shopAtom } from "@/atoms/shop";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { usePaymentGetProductQuery } from "@/query";

const ShopDesktop = lazy(() => import("@/components/shop/desktop/ShopDesktop"));
const ShopMobile = lazy(() => import("@/components/shop/mobile/ShopMobile"));

export function Component() {
  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Atoms
  const [shop, setShop] = useAtom(shopAtom);
  const [user] = useAtom(userAtom);

  // Query
  const paymentGetProducts = usePaymentGetProductQuery();

  // Functions
  const onUpdateFilter = async (key: IShopFiltersKey, value: string) => {
    const resolvedShop = await Promise.resolve(shop);
    const newFilters: IShopFilters = {};

    if (shop.filters[key] !== value) {
      newFilters[key] = value;
    } else {
      newFilters[key] = "";
    }

    setShop({
      ...resolvedShop,
      filters: {
        ...shop.filters,
        ...newFilters,
      },
    });

    const result = await paymentGetProducts.mutateAsync({
      page: 1,
      limit: 10,
      kind: newFilters.productType === undefined ? shop.filters.productType : newFilters.productType,
      life_stage: newFilters.lifeStage === undefined ? shop.filters.lifeStage : newFilters.lifeStage,
      country: user.preferences.SELECTED_COUNTRY ?? "SGP",
    });

    setShop({
      ...resolvedShop,
      filters: {
        ...shop.filters,
        ...newFilters,
      },
      // productList: result.data.products.filter((product) => product.country === user.preferences.SELECTED_COUNTRY) ?? [],
      productList: result.data.products ?? [],
      productPagination: result.metadata,
    });
  };

  const onUpdatePage = async (page: number) => {
    const resolvedShop = await Promise.resolve(shop);

    setShop({
      ...resolvedShop,
      productPagination: {
        ...resolvedShop.productPagination,
        page: page,
      },
    });

    const result = await paymentGetProducts.mutateAsync({
      page: page,
      limit: 10,
      kind: shop.filters.productType,
      life_stage: shop.filters.lifeStage,
      country: user.preferences.SELECTED_COUNTRY ?? "SGP",
    });

    setShop({
      ...resolvedShop,
      // productList: result.data.products.filter((product) => product.country === user.preferences.SELECTED_COUNTRY) ?? [],
      productList: result.data.products ?? [],
      productPagination: result.metadata,
    });
  };

  useEffect(() => {
    setShop({
      ...shop,
      filters: {
        productType: "",
        lifeStage: "",
      },
    });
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

  return (
    <div>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ShopDesktop navigate={navigate} breakpoint={breakpoint} shop={shop} onUpdateFilter={onUpdateFilter} onUpdatePage={onUpdatePage} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ShopMobile navigate={navigate} breakpoint={breakpoint} shop={shop} onUpdateFilter={onUpdateFilter} onUpdatePage={onUpdatePage} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
