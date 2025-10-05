"use client";

import { useAtom } from "jotai";
import { Fragment, useEffect } from "react";

import { useApiGetShopPolicy } from "@/api/payment/shop-policy";
import { useApiGetUserMembership } from "@/api/user/membership";
import { IShopPolicy, shopAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { formatMoneyCurrency } from "@/lib/number";
import { TCurrency } from "@/types/locale";

const NavigateSectionHeroPrice = () => {
  const [shop, setShop] = useAtom(shopAtom);

  const { data: dataShopPolicy, isSuccess, isFetched } = useApiGetShopPolicy({});
  const { data: dataMembership, isFetched: isMembershipFetched } = useApiGetUserMembership({});

  useEffect(() => {
    if (isSuccess) {
      setShop((prev) => ({ ...prev, shopPolicy: dataShopPolicy.data as unknown as IShopPolicy }));
    }
  }, [isSuccess, dataShopPolicy]);

  return (
    <Fragment>
      <ShowIf condition={!isFetched || !isMembershipFetched}>
        <Skeleton className="w-40 h-8" />
      </ShowIf>
      <ShowIf condition={isFetched && isMembershipFetched}>
        <ShowIf condition={dataMembership?.data.membership_name !== "CORPORATE"}>
          <div className="flex flex-row items-center gap-2">
            <Text as="span" variant="h6" className="hidden desktop:inline-block">
              {formatMoneyCurrency(
                shop.shopPolicy?.appointment_price_cents ?? 29,
                (shop.shopPolicy?.currency ?? "sgd") as TCurrency,
                shop.shopPolicy,
              )}
            </Text>
            <Text as="span" variant="h5" className="inline-block desktop:hidden">
              {formatMoneyCurrency(
                shop.shopPolicy?.appointment_price_cents ?? 29,
                (shop.shopPolicy?.currency ?? "sgd") as TCurrency,
                shop.shopPolicy,
              )}
            </Text>
            <Text as="span" variant="body">
              per call
            </Text>
          </div>
        </ShowIf>
        <ShowIf condition={dataMembership?.data.membership_name === "CORPORATE"}>
          <div className="flex flex-row items-center gap-2">
            <Text as="span" variant="h6" className="hidden desktop:inline-block">
              FREE
            </Text>
            <Text as="span" variant="h5" className="inline-block desktop:hidden">
              FREE
            </Text>
            <Text as="span" variant="body">
              per call
            </Text>
          </div>
        </ShowIf>
      </ShowIf>
    </Fragment>
  );
};

export default NavigateSectionHeroPrice;
