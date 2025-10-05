"use client";

import { useAtom } from "jotai";
import { Fragment, useEffect } from "react";

import { useApiGetShopPolicy } from "@/api/payment/shop-policy";
import { IShopPolicy, shopAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { formatMoneyCurrency } from "@/lib/number";
import { cn } from "@/lib/utils";
import { TCurrency } from "@/types/locale";

const NavigateSectionBookCallPrice = ({ className }: { className?: string }) => {
  const [shop, setShop] = useAtom(shopAtom);

  const { data: dataShopPolicy, isSuccess, isFetched } = useApiGetShopPolicy({});

  useEffect(() => {
    if (isSuccess) {
      setShop((prev) => ({ ...prev, shopPolicy: dataShopPolicy.data as unknown as IShopPolicy }));
    }
  }, [isSuccess, dataShopPolicy]);

  return (
    <Fragment>
      <ShowIf condition={!isFetched}>
        <Skeleton className="w-40 h-8" />
      </ShowIf>
      <ShowIf condition={isFetched}>
        <div className="flex flex-row items-center gap-2">
          <Text variant="h6" className={className}>
            {formatMoneyCurrency(shop.shopPolicy?.appointment_price_cents ?? 29, (shop.shopPolicy?.currency ?? "sgd") as TCurrency, shop.shopPolicy)}
          </Text>
          <Text as="span" variant="body" className={cn("hidden desktop:inline-block", className)}>
            per call
          </Text>
        </div>
      </ShowIf>
    </Fragment>
  );
};

export default NavigateSectionBookCallPrice;
