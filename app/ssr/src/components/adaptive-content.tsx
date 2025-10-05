import { cn } from "@/lib/utils";
import { Fragment, JSX } from "react";

/**
 * This component is used to render different content based on the screen size.
 * It takes two props: desktop and mobile, which are the content to be displayed on desktop and mobile screens respectively.
 * It uses the Fragment component to group the two divs without adding extra nodes to the DOM.
 *
 * Usage:
 * <AdaptiveContent
 *   desktop={<DesktopComponent />}
 *   mobile={<MobileComponent />}
 * />
 *
 * @example
 * <AdaptiveContent
 *   desktop={<Text variant="body">{description}</Text>}
 *   mobile={<Text variant="body">{description}</Text>}
 * />
 */
export const AdaptiveContent = ({
  desktop,
  tablet,
  mobile,
}: {
  desktop?: JSX.Element;
  tablet?: JSX.Element;
  mobile: JSX.Element;
}) => {
  return (
    <Fragment>
      {desktop && <div className={cn("hidden", "desktop:block")}>{desktop}</div>}
      {tablet && <div className={cn("hidden", "tablet:block")}>{tablet}</div>}
      <div className={cn("block", "desktop:hidden")}>{mobile}</div>
    </Fragment>
  );
};
