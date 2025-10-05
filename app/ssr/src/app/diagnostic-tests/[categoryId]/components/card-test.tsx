import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { formatMoneyCurrency } from "@/lib/number";
import { TTest, TTestCategory } from "@/types/diagnostic-tests";
import Link from "next/link";
import type { FC } from "react";

type CardTestProps = {
  category: TTestCategory;
  test: TTest;
};

const CardTest: FC<CardTestProps> = ({ test, category }) => {
  const testPrice = test.prices[0];
  return (
    <div className="flex flex-col items-start justify-between gap-7 h-full bg-neutral-n0 rounded-xl px-6 py-4 desktop:p-0 max-w-105 tablet:mx-auto">
      <div className="w-full inline-flex justify-center">
        <img src={test.imagePath} alt={test.name} className="w-full max-w-[300px] h-auto" />
      </div>

      <div className="flex flex-col flex-1 space-y-6 w-full">
        {/* Title Block with Consistent Height */}
        <div className="space-y-2 min-h-[60px]">
          <Text variant="h5" className="text-balance">
            {test.name}
          </Text>
        </div>

        {test.caption && (
          <div className="flex-grow">
            <Text variant="body" className="font-semibold">
              {test.caption}
            </Text>
          </div>
        )}

        {/* Description Block with Consistent Height */}
        <div className="flex-grow min-h-[100px]">
          <Text variant="body">{test.description}</Text>
        </div>

        {/* Price and Buttons Block */}
        <div className="mt-auto space-y-4">
          <div>
            <Text variant="subheading">
              {formatMoneyCurrency(testPrice.price, testPrice.currency, {
                country: testPrice.country,
                country_code: testPrice.country_code,
                currency: testPrice.currency,
                shipping_fee_cents: 0,
                free_shipping_threshold_cents: 0,
                show_decimal: testPrice.show_decimal,
                thousand_separator: testPrice.thousand_separator,
                appointment_price_cents: 0,
                non_cents: testPrice.non_cents,
              })}
            </Text>
          </div>
          <div className="flex flex-row items-start desktop:items-center gap-4">
            <Button asChild variant="default">
              <Link href={`/diagnostic-tests/${category}/${test.id}`}>Learn More</Link>
            </Button>

            <Button asChild variant="tertiary">
              <Link href={`/diagnostic-tests/${category}/${test.id}/checkout`}>
                Buy
                <Icon>arrow_forward</Icon>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardTest;
