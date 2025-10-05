import DevOnly from "@/components/dev-only";
import { Icon, IconProps } from "@/components/icon";
import { Button, ButtonProps } from "@/components/ui/button";
import { Text, TextProps } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import { type FC } from "react";

type StylesheetPageProps = {};

const buttonVariants: Array<ButtonProps["variant"]> = [
  "default",
  "secondary",
  "secondary_grey",
  "tertiary",
  "tertiary_2",
  "b2b_default",
  "b2b_secondary",
  "b2b_tertiary",
  "b2b_tertiary_2",
  "destructive",
  "ghost",
  "link",
  "icon",
  "icon_primary",
  "icon_secondary",
];

const buttonSizes: Array<ButtonProps["size"]> = ["default", "sm", "icon", "icon_sm", "icon_default", "icon_lg", "icon_xl"];

const textVariants: Array<TextProps["variant"]> = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subheading",
  "subheading2",
  "buttonText",
  "altButtonText",
  "subtitle",
  "subtitle2",
  "body",
  "body2",
  "caption",
  "overline",
];

export const metadata: Metadata = {
  title: "Styleguide",
};

const StylesheetPage: FC<StylesheetPageProps> = () => {
  return (
    <DevOnly>
      <div>
        <header className="sticky top-0 left-0 right-0 bg-background-bgp100 px-4 py-6 shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-0">
            <div className="flex flex-row items-center justify-between">
              <Text variant="h5">Styleguide</Text>

              <div className="flex flex-row items-center justify-start gap-4">
                <Button asChild variant="default" size="sm">
                  <a href="#buttons">Buttons</a>
                </Button>

                <Button asChild variant="secondary" size="sm">
                  <a href="#typography">Typography</a>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto p-4">
          <div className="space-y-16">
            {/* Buttons */}
            <div id="buttons" aria-hidden="true" className="h-0" />

            <div className="space-y-8">
              <Text variant="h3">Buttons</Text>

              <div className="grid grid-cols-1 gap-8 desktop:grid-cols-2 desktop-xl:grid-cols-3">
                {buttonVariants.map((variant) => {
                  const isIconVariant = variant?.startsWith("icon");

                  return (
                    <div key={variant} className="flex flex-col items-stretch justify-start border border-gray-200 rounded-lg">
                      <Text variant="body" className="bg-neutral-100 rounded-t-lg px-4 py-3 font-semibold">
                        Variant: {variant}
                      </Text>

                      <div className="px-4 py-3">
                        {isIconVariant ? (
                          <div className="flex flex-col items-center justify-center gap-4">
                            {buttonSizes
                              .filter((size) => size?.startsWith("icon"))
                              .map((size) => {
                                let iconSize: IconProps["size"] = "md";
                                if (size === "icon_default") {
                                  iconSize = "xl";
                                } else if (size === "icon_lg" || size === "icon_xl") {
                                  iconSize = "2xl";
                                }

                                return (
                                  <div
                                    key={`${variant}-${size}`}
                                    className={cn(
                                      "w-full flex flex-row items-center justify-between gap-4",
                                      "border border-gray-200 rounded-lg px-4 py-3",
                                    )}
                                  >
                                    <div>
                                      <Text variant="body" className="text-neutral-500">
                                        Size: <strong>{size}</strong>
                                      </Text>
                                      <Text variant="body2" className="text-neutral-500">
                                        Icon Size: <strong>{iconSize}</strong>
                                      </Text>
                                    </div>
                                    <Button variant={variant} size={size}>
                                      <Icon size={iconSize}>arrow_left_alt</Icon>
                                    </Button>
                                  </div>
                                );
                              })}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center gap-4">
                            {buttonSizes
                              .filter((size) => size?.startsWith("icon") === false)
                              .map((size) => (
                                <div
                                  key={`${variant}-${size}`}
                                  className={cn(
                                    "w-full flex flex-row items-center justify-between gap-4",
                                    "border border-gray-200 rounded-lg px-4 py-3",
                                  )}
                                >
                                  <Text variant="body" className="text-neutral-500">
                                    Size: <strong>{size}</strong>
                                  </Text>

                                  <Button variant={variant} size={size}>
                                    Button
                                  </Button>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Typography */}
            <div id="typography" aria-hidden="true" className="h-0" />
            <div className="space-y-8">
              <Text variant="h3">Typography</Text>

              <div className="grid grid-cols-1 gap-8">
                {textVariants.map((variant) => {
                  return (
                    <div key={variant}>
                      <div className="flex flex-col items-stretch justify-start border border-gray-200 rounded-lg">
                        <Text variant="body" className="bg-neutral-100 rounded-t-lg px-4 py-3 font-semibold">
                          Text {variant}
                        </Text>

                        <div className="px-4 py-3 space-y-2">
                          <Text variant="body2" className="text-neutral-500">
                            Text variant: <span className="font-semibold">{variant}</span>
                          </Text>
                          <Text variant={variant} className="text-neutral-500">
                            The quick brown fox jumps over the lazy dog
                          </Text>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DevOnly>
  );
};

export default StylesheetPage;
