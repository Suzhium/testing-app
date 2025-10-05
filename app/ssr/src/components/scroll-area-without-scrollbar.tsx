import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type ScrollAreaWithoutScrollbarProps = {
  className?: string;
  children: React.ReactNode;
  orientation?: "vertical" | "horizontal";
};

/**
 * A React functional component that renders a scrollable area without visible scrollbars.
 * This component is designed for cases where you want to provide scrolling functionality
 * without displaying the default browser scrollbars.
 *
 * Note: If you need visible scrollbars or more advanced scrolling features, consider using
 * the `ScrollArea` component from `@/components/ui/scroll-area.tsx`. For more details, refer to
 * the official documentation: https://ui.shadcn.com/docs/components/scroll-area
 *
 * @param {ScrollAreaWithoutScrollbarProps} props - The props for the component.
 * @param {string} [props.className] - Additional CSS classes to apply to the scrollable area.
 * @param {ReactNode} props.children - The content to be rendered inside the scrollable area.
 * @param {"vertical" | "horizontal"} [props.orientation="vertical"] - The scroll orientation.
 *   - `"vertical"`: Enables vertical scrolling.
 *   - `"horizontal"`: Enables horizontal scrolling.
 *
 * @returns {ReactNode} A scrollable container without visible scrollbars.
 */
const ScrollAreaWithoutScrollbar = ({ className, children, orientation = "vertical" }: ScrollAreaWithoutScrollbarProps): ReactNode => {
  return (
    <div
      className={cn(
        "whitespace-nowrap",
        orientation === "horizontal" && "overflow-x-auto",
        orientation === "vertical" && "overflow-y-auto",
        className,
      )}
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        scrollBehavior: "smooth",
      }}
    >
      {children}
    </div>
  );
};

export default ScrollAreaWithoutScrollbar;
