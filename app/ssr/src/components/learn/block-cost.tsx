import { IShopPolicy } from "@/atoms";
import { Text } from "@/components/ui/text";
import { formatMoneyCurrency } from "@/lib/number";
import { TLearnCoursePrice } from "@/types/learn";
import type { FC } from "react";

type BlockCostProps = {
  accessCost: TLearnCoursePrice["price"];
  accessCurrency: TLearnCoursePrice["currency"];
  accessDuration: number;
  policy: IShopPolicy;
};

const BlockCost: FC<BlockCostProps> = ({ accessCost, accessCurrency, accessDuration, policy }) => {
  return (
    <div className="space-x-2">
      <Text as="span" variant="subheading" className="inline-block">
        {formatMoneyCurrency(accessCost, accessCurrency, policy)}
      </Text>
      <Text as="span" variant="body">
        for {accessDuration}-month access
      </Text>
    </div>
  );
};

export default BlockCost;
