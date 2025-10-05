import BlockAvailability from "@/app/diagnostic-tests/[categoryId]/components/block-availability";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useBloodTest } from "@/hooks/use-blood-test";
import { formatMoneyCurrency } from "@/lib/number";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type SectionHeroProps = {
  onClickBackButton?: () => void;
};

const SectionHero: FC<SectionHeroProps> = ({ onClickBackButton }) => {
  const { category, test, categoryId, testId, testPrice, testPricePolicy } = useBloodTest();
  if (!category || !test || !testPrice) return null;

  return (
    <section>
      <Container className="pb-15 desktop:p-8 desktop-lg:px-19 desktop-lg:py-20">
        <div className="flex flex-col tablet:flex-row items-start justify-between gap-6">
          {/*  */}
          <div
            className={cn(
              "relative flex-1 inline-flex justify-center",
              "min-w-full max-w-[343px]",
              "tablet:min-w-1/2 tablet:w-1/2  tablet:pt-8",
              "desktop:min-w-1/2 tablet:w-[646px]",
            )}
          >
            <Button
              className="flex absolute top-4 left-4 shadow desktop:top-0 desktop:left-0 desktop:shadow-none"
              variant="icon"
              size="icon_default"
              onClick={onClickBackButton}
            >
              <Icon size="xl">arrow_left_alt</Icon>
            </Button>

            <img src={test.imagePath} alt={test.name} className="w-full max-w-[472px] h-auto" />
          </div>

          {/*  */}
          <div className="flex-1 flex flex-col items-start gap-8 tablet:pt-8 desktop:gap-6 px-4 desktop:px-0">
            <div className="flex flex-col items-start gap-6 desktop:gap-4">
              <BlockAvailability />
              <Text variant="h3">{test.name}</Text>

              {test.caption && (
                <div className="flex-grow">
                  <Text variant="body" className="font-semibold">
                    {test.caption}
                  </Text>
                </div>
              )}

              <Text variant="body">{test.descriptionLong}</Text>

              <Text variant="h6">{formatMoneyCurrency(testPrice.price, testPrice.currency, testPricePolicy)}</Text>
            </div>

            <div className="space-y-4 w-full">
              <Button asChild variant="default" className="w-full tablet:w-auto tablet:min-w-62">
                <a href={`/diagnostic-tests/${categoryId}/${testId}/checkout`}>Buy Now</a>
              </Button>

              {test.note && <Text variant="body2">{test.note}</Text>}
            </div>
          </div>
          {/*  */}
        </div>
      </Container>
    </section>
  );
};

export default SectionHero;
